import TextField from "@mui/material/TextField";
import type { TextFieldProps } from "@mui/material/TextField";
import type { ReactNode } from "react";

type AppTextFieldProps = TextFieldProps & {
  label: string | ReactNode;
};

/**
 * アプリ共通のテキスト入力部品。
 *
 * MUI の TextField を、高さとラベルの位置を揃えたうえでラップしたもの。
 * AppSelect と並べたときに見た目が揃うようにしている。
 * TextField の props はそのまま渡せる。
 *
 * @param props.fullWidth 親要素の幅いっぱいに広げるか。既定は true
 * @param props.sx        追加のスタイル。ここで指定した内容は既定のスタイルより優先される
 * @param props.label     ラベル(項目名)
 * @param props.props     その他の TextField の props(value, onChange, error など)
 */
const AppTextField = ({
  fullWidth = true,
  sx,
  ...props
}: AppTextFieldProps) => {
  return (
    <TextField
      {...props}
      fullWidth={fullWidth}
      sx={{
        // AppSelect(高さ 56)と高さを揃える
        "& .MuiInputBase-root": {
          height: 56,
        },
        // 【要確認】高さを 56 に固定したことでラベルの位置がずれるため、
        // 入力前・フォーカス時・入力後のそれぞれで位置を手動で調整している
        "& .MuiInputLabel-root": {
          transform: "translate(14px, 18px) scale(1)",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          transform: "translate(14px, -9px) scale(0.75)",
        },
        "& .MuiInputLabel-root.MuiInputLabel-shrink": {
          transform: "translate(14px, -9px) scale(0.75)",
        },
        // 呼び出し側の指定で上書きできるよう、最後に展開する
        ...sx,
      }}
    />
  );
};

export default AppTextField;
