namespace AssetManagementSystem.Api.Domain
{
    public enum PermissionsList
    {
        // 参照ユーザー
        // （閲覧のみ、編集不可）
        Viewer = 0, 

        // 一般ユーザー
        // （閲覧・編集可能）
        General = 1,

        // マネージャー
        // （閲覧・編集可能・所属グループのユーザー管理可能）
        Manager = 2,

        // 管理者
        // （閲覧・編集・ユーザー管理可能）
        Admin = 3,

        // システム管理者
        // （閲覧・編集・ユーザー管理・システム設定可能）
        SuperAdmin = 4,
    }
}
