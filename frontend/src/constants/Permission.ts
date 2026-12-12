import type { SelectOption } from "../components/ui/AppSelect";

export const permissionOptions: SelectOption[] = [
    {
        value: "0",
        label: "閲覧"
    },
    {
        value: "1",
        label: "一般"
    },
    {
        value: "2",
        label: "マネージャー"
    },
    {
        value: "3",
        label: "管理者"
    },
    {
        value: "4",
        label: "システム管理者"
    }
]

export const PERMISSION_SUPER_ADMIN = 4;

export const getPermissionLabel = (id: number | null | undefined) =>
    permissionOptions.find((o) => o.value === String(id))?.label ?? "";