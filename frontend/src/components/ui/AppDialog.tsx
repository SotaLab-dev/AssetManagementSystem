import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { type ReactNode } from "react";

type AppDialogProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  actions?: ReactNode;
  children?: ReactNode;
};

/**
 * アプリ共通のダイアログ部品。
 *
 * MUI の Dialog / DialogTitle / DialogContent / DialogActions の組み合わせを
 * 毎回書かずに済むようにまとめたもの。
 * 通常は直接使わず、DialogProvider(useDialog)経由で表示する。
 *
 * @param props.open     true の間ダイアログを表示する
 * @param props.onClose  背景クリックや Esc キーで閉じるときの処理
 * @param props.title    タイトル。省略するとタイトル欄を表示しない
 * @param props.actions  下部に並べるボタン類。省略するとボタン欄を表示しない
 * @param props.children 本文
 */
export const AppDialog = ({
  open,
  onClose,
  title,
  actions,
  children,
}: AppDialogProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      // ダイアログごとに幅が変わらないよう、幅を固定の最大サイズに統一する
      fullWidth
      maxWidth="sm"
    >
      {/* title / actions は任意。簡易な通知ダイアログでも使えるように、
      渡されたときだけ表示する */}
      {title && <DialogTitle>{title}</DialogTitle>}
      <DialogContent>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  );
};
