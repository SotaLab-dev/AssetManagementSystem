using AssetManagementSystem.Api.Domain;
using AssetManagementSystem.Api.Entities;
using AssetManagementSystem.Api.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace AssetManagementSystem.Api.Data
{
    public static class DbSeeder
    {
        // アカウントが1件も無いときだけ、システム管理者を1人作る（開発用）
        public static async Task SeedInitialSuperAdminAsync(IServiceProvider services, IConfiguration config)
        {
            var db = services.GetRequiredService<AppDbContext>();
            if (await db.Accounts.AnyAsync()) return;

            var userId = config["Seed:UserId"];
            var accountName = config["Seed:AccountName"];
            var password = config["Seed:Password"];
            if (string.IsNullOrWhiteSpace(userId) ||
                string.IsNullOrWhiteSpace(accountName) ||
                string.IsNullOrWhiteSpace(password)) return;

            var hasher = services.GetRequiredService<IPasswordService>();
            var now = DateTime.Now.ToString("yyyy/MM/dd HH:mm:ss");
            var hash = hasher.HashPassword(password);

            if (!await db.Users.AnyAsync(u => u.UserId == userId))
            {
                db.Users.Add(new Users
                {
                    UserId = userId,
                    UserName = accountName,
                    Password = hash,
                    CreatedAt = now,
                    UpdatedAt = now
                });
            }

            var account = new Accounts
            {
                AccountId = Guid.NewGuid(),
                UserId = userId,
                AccountName = accountName,
                Password = hash,
                CreatedAt = now,
                UpdatedAt = now
            };
            db.Accounts.Add(account);
            db.PermissionManager.Add(new PermissionManager
            {
                AccountId = account.AccountId,
                PermissionId = (int)PermissionsList.SuperAdmin
            });

            await db.SaveChangesAsync();
        }
    }
}