import { Messages } from "../../../constants/Messages";
import { useDialog } from "../../../contexts/DialogProvider";
import { Button } from "@mui/material";

type ConfirmDialogConfig = {
  title: string;
  message: string;
  onOk: () => void | Promise<void>;
};
export const useConfirmDialog = () => {
  const { showDialog, closeDialog } = useDialog();

  const showConfirm = ({ title, message, onOk }: ConfirmDialogConfig) => {
    showDialog({
      title: title,
      content: <div>{message}</div>,
      actions: (
        <>
          <Button onClick={closeDialog}>{Messages.buttonName.cancel}</Button>
          <Button
            onClick={async () => {
              await onOk();
              closeDialog();
            }}
            variant="contained"
          >
            {Messages.buttonName.ok}
          </Button>
        </>
      ),
      open: false,
    });
  };
  return {
    showConfirm,
  };
};
