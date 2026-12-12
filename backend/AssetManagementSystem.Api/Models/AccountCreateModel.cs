namespace AssetManagementSystem.Api.Models
{
    public class AccountCreateModel
    {
        public string UserId { get; set; } = string.Empty;

        public string AccountName { get; set; } = string.Empty;

        public string Password { get; set; } = string.Empty;

        // 権限ID（PermissionsList の値。未指定の場合は 0 = Viewer）
        public int Permission { get; set; }
    }
}
