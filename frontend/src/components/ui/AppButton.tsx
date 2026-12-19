import Button from "@mui/material/Button";
import type { ButtonProps } from "@mui/material/Button";
import type { ReactNode } from "react";

// MUI の Button が持つ props のうち、このアプリで使うものだけを公開する。
// 全部を公開すると使い方がばらつくため、必要なものに絞っている。
type AppButtonProps = {
  children: ReactNode;
  onClick?: ButtonProps["onClick"];

  type?: ButtonProps["type"];
  variant?: ButtonProps["variant"];
  color?: ButtonProps["color"];

  disabled?: boolean;
  fullWidth?: boolean;
  startIcon?: ButtonProps["startIcon"];
};

/**
 * アプリ共通のボタン部品。
 *
 * MUI の Button を薄くラップし、画面ごとにボタンの既定値がばらつかないようにする。
 * 画面側は MUI を直接使わず、このコンポーネントを使う。
 *
 * @param props.children  ボタンに表示する内容(文言など)
 * @param props.onClick   クリック時の処理
 * @param props.type      ボタンの種類。既定は "button"
 * @param props.variant   見た目の種類。既定は "contained"(塗りつぶし)
 * @param props.color     色。既定は "primary"。削除など注意が必要な操作には "error" を渡す
 * @param props.disabled  true の場合は押せなくする
 * @param props.fullWidth true の場合は親要素の幅いっぱいに広げる
 * @param props.startIcon ボタン文言の左に表示するアイコン
 */
const AppButton = ({
  children,
  onClick,
  // 既定を "button" にしているのは、フォーム内に置いたときに
  // 意図せず submit されるのを防ぐため
  type = "button",
  variant = "contained",
  color = "primary",
  disabled = false,
  fullWidth = false,
  startIcon,
}: AppButtonProps) => {
  return (
    <Button
      type={type}
      variant={variant}
      color={color}
      disabled={disabled}
      fullWidth={fullWidth}
      onClick={onClick}
      startIcon={startIcon}
    >
      {children}
    </Button>
  );
};

export default AppButton;
