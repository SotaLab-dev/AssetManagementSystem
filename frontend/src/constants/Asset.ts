import type { SelectOption } from "../components/ui/AppSelect";
import { Messages } from "./Messages";

export const assetCategoryOptions: SelectOption[] = [
  {
    value: Messages.assetCategoryOptions.pc.value,
    label: Messages.assetCategoryOptions.pc.label,
  },
  {
    value: Messages.assetCategoryOptions.monitor.value,
    label: Messages.assetCategoryOptions.monitor.label,
  },
  {
    value: Messages.assetCategoryOptions.smartphone.value,
    label: Messages.assetCategoryOptions.smartphone.label,
  },
];

export const assetStatusOptions: SelectOption[] = [
  {
    value: Messages.assetStatusOptions.use.value,
    label: Messages.assetStatusOptions.use.label,
  },
  {
    value: Messages.assetStatusOptions.lend.value,
    label: Messages.assetStatusOptions.lend.label,
  },
  {
    value: Messages.assetStatusOptions.broken.value,
    label: Messages.assetStatusOptions.broken.label,
  },
];

export const assetCategorySearchOptions: SelectOption[] = [
  {
    value: "",
    label: "すべて",
  },
  ...assetCategoryOptions,
];

export const assetStatusSearchOptions: SelectOption[] = [
  {
    value: "",
    label: "すべて",
  },
  ...assetStatusOptions,
];

export const DEFAULT_ASSET_STATUS = assetStatusOptions[0].value;
