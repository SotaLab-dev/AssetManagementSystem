import { createContext, useState, useContext, type ReactNode } from "react";
import { AppDialog } from "../components/ui/AppDialog";

type DialogConfig = {
  open: boolean;
  title: string;
  content: ReactNode | null;
  actions: ReactNode | null;
};

type DialogContextType = {
  showDialog: (config: Omit<DialogConfig, "open">) => void;
  closeDialog: () => void;
};

const DialogContext = createContext<DialogContextType | undefined>(undefined);

/**
 * アプリ全体で共通のダイアログを管理するプロバイダー。
 *
 * ダイアログ本体(AppDialog)をここに 1 つだけ置き、
 * どの画面からも useDialog().showDialog で内容を渡して表示できるようにする。
 * 画面ごとに Dialog と開閉用の state を持たずに済ませるための仕組み。
 * App.tsx で、ルーティング全体を囲むように配置している。
 *
 * @param props.children このプロバイダーの配下に置くコンポーネント
 */
export const DialogProvider = ({ children }: { children: ReactNode }) => {
  const [dialog, setDialog] = useState<DialogConfig>({
    open: false,
    title: "",
    content: null,
    actions: null,
  });

  const showDialog = (config: Omit<DialogConfig, "open">) =>
    setDialog({ ...config, open: true });
  // 閉じるときは open だけを false にする。
  // 中身まで消すと、閉じるアニメーション中に表示が空になってしまうため
  const closeDialog = () => setDialog((d) => ({ ...d, open: false }));

  return (
    <DialogContext.Provider value={{ showDialog, closeDialog }}>
      {children}

      <AppDialog
        open={dialog.open ?? false}
        onClose={closeDialog}
        title={dialog.title}
        actions={dialog.actions}
      >
        {dialog.content}
      </AppDialog>
    </DialogContext.Provider>
  );
};

/**
 * 共通ダイアログを操作するためのフック。
 *
 * @returns showDialog ダイアログを表示する関数
 * @returns closeDialog ダイアログを閉じる関数
 * @throws DialogProvider の外で呼ばれた場合。設定漏れに早く気づけるようエラーにしている
 */
export const useDialog = () => {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("useDialog must be used inside DialogProvider");
  return ctx;
};
