using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace AssetManagementSystem.Api.Services
{
    public class JwtService
    {
        private readonly TokenValidationParameters _validationParams;

        public JwtService(TokenValidationParameters validationParams)
        {
            _validationParams = validationParams;
        }

        public (string userId, string accountName) ValidateAndGetUserId(string token)
        {
            var handler = new JwtSecurityTokenHandler();

            var principal = handler.ValidateToken(token, _validationParams, out _);

            var userId = principal.FindFirstValue("userId")
                ?? throw new SecurityTokenException("UserId not found in token");

            var accountName = principal.FindFirstValue("accountName")
                ?? throw new SecurityTokenException("AccountName not found in token");

            return (userId, accountName);
        }
    }
}
