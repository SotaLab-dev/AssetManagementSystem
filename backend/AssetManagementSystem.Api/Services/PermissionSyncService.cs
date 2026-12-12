using AssetManagementSystem.Api.Data;
using AssetManagementSystem.Api.Domain;
using AssetManagementSystem.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace AssetManagementSystem.Api.Services
{
    public class PermissionSyncService
    {
        private readonly AppDbContext _db;

        public PermissionSyncService(AppDbContext db)
        {
            _db = db;
        }

        public async Task SyncAsync()
        {
            var enumValues = Enum.GetValues(typeof(PermissionsList))
                                 .Cast<PermissionsList>()
                                 .ToList();

            var dbPermissions = await _db.Permissions.ToListAsync();

            // ① Enum → DB に無いものを追加
            foreach (var enumValue in enumValues)
            {
                if (!dbPermissions.Any(p => p.PermissionId == (int)enumValue))
                {
                    _db.Permissions.Add(new Permissions
                    {
                        PermissionId = (int)enumValue,
                        PermissionName = enumValue.ToString()
                    });
                }
            }

            // ② DB にあるが Enum に無いものを削除（必要なら）
            foreach (var dbPermission in dbPermissions)
            {
                if (!enumValues.Any(e => (int)e == dbPermission.PermissionId))
                {
                    _db.Permissions.Remove(dbPermission);
                }
            }

            await _db.SaveChangesAsync();
        }
    }
}
