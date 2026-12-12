using AssetManagementSystem.Api.Services;
using AssetManagementSystem.Api.Interfaces;
using AssetManagementSystem.Api.Data;
using AssetManagementSystem.Api.Middleware;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// DbContext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString)
);

// JWT設定
var jwtSettings = builder.Configuration.GetSection("Jwt");
var key = Encoding.UTF8.GetBytes(jwtSettings["Key"]!);

// 検証パラメータを1つ作り、JwtService と AddJwtBearer の両方で共有する
var tokenValidationParameters = new TokenValidationParameters
{
    ValidateIssuer = true,
    ValidateAudience = true,
    ValidateLifetime = true,
    ValidateIssuerSigningKey = true,
    ValidIssuer = jwtSettings["Issuer"],
    ValidAudience = jwtSettings["Audience"],
    IssuerSigningKey = new SymmetricSecurityKey(key)
};


// TokenValidationParameters を DI に登録（Singleton）
builder.Services.AddSingleton(tokenValidationParameters);

// JwtService（TokenValidationParameters を使う）
builder.Services.AddScoped<JwtService>();

// Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    // これが無いと署名キーが未設定のまま検証されて、常に 401 になる
    options.TokenValidationParameters = tokenValidationParameters;

    options.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            // Authorization ヘッダーが無い場合のみ Cookie を使う
            if (string.IsNullOrEmpty(context.Token))
            {
                var token = context.Request.Cookies["token"];
                if (!string.IsNullOrWhiteSpace(token))
                {
                    context.Token = token;
                }
            }

            return Task.CompletedTask;
        }
    };
});


builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<IPasswordService, BCryptPasswordService>();
builder.Services.AddScoped<PermissionSyncService>();
// CORS を追加
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // Cookie を許可
    });
});


var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

using (var scope = app.Services.CreateScope())
{
    var syncService = scope.ServiceProvider.GetRequiredService<PermissionSyncService>();
    await syncService.SyncAsync();

    if (app.Environment.IsDevelopment())
    {
        await DbSeeder.SeedInitialSuperAdminAsync(scope.ServiceProvider, app.Configuration);
    }
}

app.UseRouting();

// CORS を適用（UseRouting の直後）
app.UseCors("AllowFrontend");

app.UseMiddleware<CsrfValidationMiddleware>();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
