import { Typography } from "@mui/material";
import { useDialog } from "../../../contexts/DialogProvider";
import AppButton from "../../ui/AppButton";
import { Messages } from "../../../constants/Messages";
import { getApiErrorMessage } from "../../../services/api/errorMessage";

export const useErrorDialog = () => {
    const {showDialog, closeDialog} = useDialog();

    const showError = (message: string, title: string = "エラー") => {
        showDialog({
            title,
            content: (
                <Typography sx={{ whitespace: "pre-line" }}>{message}</Typography>
            ),
            actions: (
                <AppButton onClick={closeDialog} color="primary">
                    {Messages.buttonName.close}
                </AppButton>
            ),
        });
    };

    const showApiError = (error: unknown, overrides: Partial<Record<number, string>> = {},

    ) => {
        showError(getApiErrorMessage(error, overrides));
    }
    return { showError, showApiError };
}