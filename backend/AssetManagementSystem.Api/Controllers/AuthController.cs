using AssetManagementSystem.Api.Data;
using AssetManagementSystem.Api.Domain;
using AssetManagementSystem.Api.DTO;
using AssetManagementSystem.Api.Entities;
using AssetManagementSystem.Api.Interfaces;
using AssetManagementSystem.Api.Models;
using AssetManagementSystem.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AssetManagementSystem.Api.Controllers
{
    [ApiController]
    [Route("api/auth/")]

    public class AuthController : Controller
    {
        private readonly IConfiguration _configuration;

        private readonly AppDbContext _authContext;

        private readonly IPasswordService _passwordService;

        private readonly JwtService _jwtService;

        public AuthController(
            IConfiguration configuration,
            AppDbContext authDbContext,
            IPasswordService passwordService,
            JwtService jwtService)
        {
            _configuration = configuration;
            _authContext = authDbContext;
            _passwordService = passwordService;
            _jwtService = jwtService;
        }

        /// <summary>
        /// ログイン中ユーザーの権限IDを取得する。
        /// 未登録（PermissionManagerに行が無い）場合は null。
        /// </summary>
        private async Task<int?> GetCallerPermissionIdAsync()
        {
            // [Authorize] を通過したリクエストでは、JWTのクレームが User に入っている
            var userId = User.FindFirstValue("userId");
            var accountName = User.FindFirstValue("accountName");
            if (userId == null || accountName == null) return null;

            return await _authContext.Accounts
                .Where(a => a.UserId == userId && a.AccountName == accountName)
                .SelectMany(a => a.PermissionManager.Select(pm => (int?)pm.PermissionId))
                .FirstOrDefaultAsync();
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModel model)
        {
            if (string.IsNullOrWhiteSpace(model.UserId) ||
                string.IsNullOrWhiteSpace(model.AccountName) ||
                string.IsNullOrWhiteSpace(model.Password))
            {
                return BadRequest();
            }

            if (model.UserId.Length > 20 ||
                model.AccountName.Length > 20)
            {
                return BadRequest();
            }

            var account = await _authContext.Accounts.FirstOrDefaultAsync(a => a.UserId == model.UserId && a.AccountName == model.AccountName);

            if (account?.AccountName == null)
            {
                return Unauthorized();
            }

            if (account?.Password == null)
            {
                return Unauthorized();
            }

            bool passwordVerify = _passwordService.VerifyPassword(model.Password, account?.Password);

            if (!passwordVerify)
            {
                return Unauthorized();
            }

            var token = TokenService.GenerateToken(
                _configuration["Jwt:Key"],
                _configuration["Jwt:Issuer"],
                _configuration["Jwt:Audience"],
                model.UserId,
                model.AccountName
                );

            Response.Cookies.Append("token", token, new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Lax,
                Expires = DateTimeOffset.UtcNow.AddHours(1)
            });

            var csrfToken = Guid.NewGuid().ToString("N");

            Response.Cookies.Append("csrf_token", csrfToken, new CookieOptions
            {
                HttpOnly = false,
                Secure = true,
                SameSite = SameSiteMode.Lax,
                Expires = DateTimeOffset.UtcNow.AddHours(1)
            });

            var permissionId = await _authContext.PermissionManager
                .Where(pm => pm.AccountId == account.AccountId)
                .Select(pm => (int?)pm.PermissionId)
                .FirstOrDefaultAsync();

            return Ok(new
            {
                accountId = account.AccountId,
                userId = account.UserId,
                accountName = account.AccountName,
                permissionId
            });

        }

        [AllowAnonymous]
        [HttpPost("logout")]
        public IActionResult Logout()
        {
            Response.Cookies.Delete("token");
            Response.Cookies.Delete("csrf_token");

            return Ok();
        }

        [Authorize]
        [HttpPost("create")]
        public async Task<IActionResult> Create([FromBody] AccountCreateModel model)
        {
            // ---- 入力チェック ----
            if (string.IsNullOrWhiteSpace(model.UserId) || model.UserId.Length > 20)
            {
                return BadRequest();
            }

            if (string.IsNullOrWhiteSpace(model.AccountName) || model.AccountName.Length > 20)
            {
                return BadRequest();
            }

            if (string.IsNullOrWhiteSpace(model.Password) ||
                model.Password.Length < 8 || model.Password.Length > 64)
            {
                return BadRequest();
            }

            // 権限IDが PermissionsList に定義された値か（未指定=0 は Viewer として有効）
            if (!Enum.IsDefined(typeof(PermissionsList), model.Permission))
            {
                return BadRequest();
            }

            // ---- 実行者の権限チェック ----
            // 権限を設定できるのはシステム管理者(SuperAdmin)のみ。
            // それ以外のユーザーは Viewer(0) 固定でしかアカウントを作れない。
            var callerPermission = await GetCallerPermissionIdAsync();
            var isSuperAdmin = callerPermission == (int)PermissionsList.SuperAdmin;

            if (!isSuperAdmin && model.Permission != (int)PermissionsList.Viewer)
            {
                return StatusCode(StatusCodes.Status403Forbidden);
            }

            // ---- 付与する権限がDBのマスタに存在するか ----
            // （マスタ未同期のまま外部キー違反で500になるのを防ぐ）
            bool isPermissionExists = await _authContext.Permissions
                .AnyAsync(p => p.PermissionId == model.Permission);

            if (!isPermissionExists)
            {
                return BadRequest();
            }

            // ---- ユーザー・アカウントの存在／重複チェック ----
            bool isUserExists = await _authContext.Users.AnyAsync(u => u.UserId == model.UserId);

            if (!isUserExists)
            {
                return NotFound();
            }

            bool isAccountNameDuplicate = await _authContext.Accounts
                .AnyAsync(a => a.UserId == model.UserId && a.AccountName == model.AccountName);

            if (isAccountNameDuplicate)
            {
                return BadRequest();
            }

            // ---- アカウント作成 ----
            string passwordHash = _passwordService.HashPassword(model.Password);

            var formattedTime = DateTime.Now.ToString("yyyy/MM/dd HH:mm:ss");

            var account = new Accounts
            {
                AccountId = Guid.NewGuid(),
                UserId = model.UserId,
                AccountName = model.AccountName,
                Password = passwordHash,
                CreatedAt = formattedTime,
                UpdatedAt = formattedTime
            };

            _authContext.Accounts.Add(account);

            // アカウントと権限を同じ SaveChanges で保存する（どちらか失敗したら両方ロールバック）
            _authContext.PermissionManager.Add(new PermissionManager
            {
                AccountId = account.AccountId,
                PermissionId = model.Permission
            });

            await _authContext.SaveChangesAsync();

            return StatusCode(StatusCodes.Status201Created);
        }
        [HttpGet("account/{accountId}")]
        public async Task<IActionResult> GetUserId(Guid accountId)
        {
            var accountInfo = await _authContext.Accounts
                                     .Where(a => a.AccountId == accountId)
                                     .Select(a => new AccountInfoDTO
                                     {
                                         UserId = a.UserId,
                                         AccountName = a.AccountName
                                     })
                                     .FirstOrDefaultAsync();

            if (accountInfo == null)
            {
                return NotFound();
            }

            return Ok(accountInfo);
        }

        [HttpGet("accounts")]
        public async Task<IActionResult> GetAccountsAsync()
        {
            var accounts = await _authContext.Accounts
                                       .Select(a => new AccountDTO
                                       {
                                           AccountId = a.AccountId,
                                           UserId = a.UserId,
                                           AccountName = a.AccountName
                                       })
                                       .ToListAsync();

            return Ok(accounts);
        }


        [Authorize]
        [HttpPut("edit/{accountId}")]
        public async Task<IActionResult> Edit(Guid accountId, [FromBody] AccountEditModel model)
        {
            if (string.IsNullOrWhiteSpace(model.AccountName))
            {
                return BadRequest();
            }

            if (model.AccountName.Length > 20)
            {
                return BadRequest();
            }

            if (string.IsNullOrWhiteSpace(model.CurrentPassword))
            {
                return BadRequest();
            }

            if (string.IsNullOrWhiteSpace(model.NewPassword))
            {
                return BadRequest();
            }

            if (model.NewPassword.Length < 8 || model.NewPassword.Length > 64)
            {
                return BadRequest();
            }

            var account = await _authContext.Accounts.FirstOrDefaultAsync(a => a.AccountId == accountId);

            if (account == null)
            {
                return NotFound();
            }

            if (account.AccountName != model.AccountName)
            {
                var isExistAccountName = await _authContext.Accounts.AnyAsync(a =>
                                            a.UserId == model.UserId &&
                                            a.AccountName == model.AccountName &&
                                            a.AccountId != accountId
                                            );
                if (isExistAccountName)
                {
                    return BadRequest();
                }

            }

            bool passwordVerify = _passwordService.VerifyPassword(model.CurrentPassword, account.Password);

            if (!passwordVerify)
            {
                return BadRequest();
            }

            string passwordHash = _passwordService.HashPassword(model.NewPassword);

            account.AccountName = model.AccountName;
            account.Password = passwordHash;
            account.UpdatedAt = DateTime.Now.ToString("yyyy/MM/dd HH:mm:ss"); ;

            await _authContext.SaveChangesAsync();
            return Ok();
        }

        [Authorize]
        [HttpDelete("delete/{accountId}")]
        public async Task<IActionResult> Delete(Guid accountId)
        {
            var account = await _authContext.Accounts
                                              .FirstOrDefaultAsync(a => a.AccountId == accountId);

            if (account == null)
            {
                return NotFound();
            }

            _authContext.Accounts.Remove(account);
            await _authContext.SaveChangesAsync();

            return NoContent();
        }

        [Authorize]
        [HttpGet("me")]
        public async Task<IActionResult> Me()
        {
            var userId = User.FindFirstValue("userId");
            var accountName = User.FindFirstValue("accountName");

            var me = await _authContext.Accounts
                .AsNoTracking()
                .Where(a => a.UserId == userId && a.AccountName == accountName)
                .Select(a => new
                {
                    accountId = a.AccountId,
                    userId = a.UserId,
                    accountName = a.AccountName,
                    permissionId = a.PermissionManager
                        .Select(pm => (int?)pm.PermissionId)
                        .FirstOrDefault()
                })
                .FirstOrDefaultAsync();

            return me == null ? Unauthorized() : Ok(me);
        }
    }
}