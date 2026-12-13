import type { SelectOption } from "../components/ui/AppSelect";
import { Messages } from "./Messages";

export const permissionOptions: SelectOption[] = [
  {
    value: Messages.permissionOptions.view.value,
    label: Messages.permissionOptions.view.label,
  },
  {
    value: Messages.permissionOptions.general.value,
    label: Messages.permissionOptions.general.label,
  },
  {
    value: Messages.permissionOptions.manager.value,
    label: Messages.permissionOptions.manager.label,
  },
  {
    value: Messages.permissionOptions.admin.value,
    label: Messages.permissionOptions.admin.label,
  },
  {
    value: Messages.permissionOptions.superAdmin.value,
    label: Messages.permissionOptions.superAdmin.label,
  },
];

export const PERMISSION_SUPER_ADMIN = 4;

export const getPermissionLabel = (id: number | null | undefined) =>
  permissionOptions.find((o) => o.value === String(id))?.label ?? "";
