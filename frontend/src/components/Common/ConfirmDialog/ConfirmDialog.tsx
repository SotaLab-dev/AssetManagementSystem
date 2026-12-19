import { Messages } from "../../../constants/Messages";
import { useDialog } from "../../../contexts/DialogProvider";
import { Button } from "@mui/material";

type ConfirmDialogConfig = {
  title: string;
  message: string;
  onOk: () => void | Promise<void>;
};

/**
 * 「キャンセル / OK」の確認ダイアログを表示するためのフック。
 *
 * 削除やログアウトなど、実行前にユーザーへ確認したい操作で使う。
 * ダイアログ本体は DialogProvider が 1 つだけ持っているので、
 * 画面側に Dialog を書かなくても showConfirm を呼ぶだけで表示できる。
 *
 * @returns showConfirm 確認ダイアログを表示する関数
 */
export const useConfirmDialog = () => {
  const { showDialog, closeDialog } = useDialog();

  /**
   * 確認ダイアログを表示する。
   *
   * @param title   ダイアログのタイトル
   * @param message 本文(確認内容)
   * @param onOk    OK ボタンを押したときに実行する処理。非同期でもよい
   */
  const showConfirm = ({ title, message, onOk }: ConfirmDialogConfig) => {
    showDialog({
      title: title,
      content: <div>{message}</div>,
      actions: (
        <>
          <Button onClick={closeDialog}>{Messages.buttonName.cancel}</Button>
          <Button
            onClick={async () => {
              // 処理の完了を待ってから閉じる。
              // 先に閉じると、処理中なのにダイアログが消えて完了したように見えてしまうため
              closeDialog();
              await onOk();
            }}
            variant="contained"
          >
            {Messages.buttonName.ok}
          </Button>
        </>
      ),
    });
  };
  return {
    showConfirm,
  };
};
