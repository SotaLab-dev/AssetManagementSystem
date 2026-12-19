import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  type SelectProps,
} from "@mui/material";

/** セレクトボックスの選択肢 1 件分 */
export type SelectOption = {
  /** 内部で扱う値(APIに送る値) */
  value: string;
  /** 画面に表示する文言 */
  label: string;
};

type AppSelectProps = {
  label: string;
  value: string;

  options: SelectOption[];

  error?: boolean;
  // バリデーション結果が string[] で返ってくるため、配列もそのまま渡せるようにしている
  helperText?: string | string[];

  onChange?: SelectProps<string>["onChange"];

  required?: boolean;
  disabled?: boolean;
};

/**
 * アプリ共通のセレクトボックス部品。
 *
 * ラベル・選択肢・エラー表示をセットで扱えるようにした MUI Select のラッパー。
 * AppTextField と並べたときに高さが揃うように作ってある。
 *
 * @param props.label      ラベル(項目名)
 * @param props.value      現在選択されている値
 * @param props.options    選択肢の一覧
 * @param props.error      true の場合はエラー表示(赤枠)にする
 * @param props.helperText 入力欄の下に表示する補足文言。エラーメッセージの表示にも使う
 * @param props.onChange   選択が変わったときの処理
 * @param props.required   true の場合は必須項目として表示する
 * @param props.disabled   true の場合は操作できなくする
 */
const AppSelect = ({
  label,
  value,
  options,
  error = false,
  helperText,
  onChange,
  required = false,
  disabled = false,
}: AppSelectProps) => {
  return (
    <FormControl
      fullWidth
      error={error}
      required={required}
      disabled={disabled}
    >
      <InputLabel>{label}</InputLabel>

      <Select<string>
        label={label}
        value={value}
        onChange={onChange}
        sx={{
          // AppTextField(高さ 56)と並べたときに高さが揃うようにする
          height: 56,
        }}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default AppSelect;
