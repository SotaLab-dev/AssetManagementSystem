import {
  Box,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AppTextField from "../../../components/ui/AppTextField";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import AppButton from "../../../components/ui/AppButton";
import type { AccountEditProps } from "../../../types/AccountForm";
import { Messages } from "../../../constants/Messages";

/**
 * アカウント編集フォームの表示部品(AccountForm の EDIT モードで使用)。
 *
 * ユーザーID(変更不可)・アカウント名・現在のパスワード・新しいパスワード・
 * 新しいパスワードの確認用の入力欄と、キャンセル・更新ボタンを画面中央のカードに表示する。
 * 値の保持や更新処理は持たず、親から渡された値と関数を使うだけの表示専用の部品。
 *
 * @param props.userId                       ユーザーID(表示のみ。変更不可)
 * @param props.accountName                  アカウント名の入力値
 * @param props.setAccountName               アカウント名を更新する関数
 * @param props.currentPassword              現在のパスワードの入力値
 * @param props.setCurrentPassword           現在のパスワードを更新する関数
 * @param props.newPassword                  新しいパスワードの入力値
 * @param props.setNewPassword               新しいパスワードを更新する関数
 * @param props.newPasswordReinput           新しいパスワード(確認用)の入力値
 * @param props.setNewPasswordReinput        新しいパスワード(確認用)を更新する関数
 * @param props.showCurrentPassword          現在のパスワードを平文で表示するか
 * @param props.showNewPassword              新しいパスワードを平文で表示するか
 * @param props.showNewPasswordReinput       新しいパスワード(確認用)を平文で表示するか
 * @param props.onToggleCurrentPassword      現在のパスワードの表示/非表示を切り替える処理
 * @param props.onToggleNewPassword          新しいパスワードの表示/非表示を切り替える処理
 * @param props.onToggleNewPasswordReinput   新しいパスワード(確認用)の表示/非表示を切り替える処理
 * @param props.onCancel                     キャンセルボタン押下時の処理
 * @param props.onUpdate                     更新ボタン押下時の処理
 * @param props.title                        フォームのタイトル
 * @param props.onSubmitButtonName           更新ボタンに表示する文言
 */
const EditForm = ({
  userId,
  accountName,
  setAccountName,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  newPasswordReinput,
  setNewPasswordReinput,
  showCurrentPassword,
  showNewPassword,
  showNewPasswordReinput,
  onToggleCurrentPassword,
  onToggleNewPassword,
  onToggleNewPasswordReinput,
  onCancel,
  onUpdate,
  title,
  onSubmitButtonName,
}: AccountEditProps & { title: string; onSubmitButtonName: string }) => {
  return (
    <Box
      sx={{
        // カードを画面の中央に配置する
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "background.default",
      }}
    >
      <Paper
        sx={{
          width: 500,
          p: 5,
        }}
      >
        <Stack spacing={3}>
          <Typography variant="h6" align="center">
            {title}
          </Typography>

          {/* ユーザーIDは編集対象のアカウントを特定する値のため、変更させず表示だけにする */}
          <AppTextField
            label={Messages.accountEdit.userId}
            value={userId}
            disabled
          />
          <AppTextField
            label={Messages.accountEdit.username}
            value={accountName}
            onChange={(event) => setAccountName(event.target.value)}
          />
          <AppTextField
            label={Messages.accountEdit.currentPassword}
            type={showCurrentPassword ? "text" : "password"}
            placeholder={Messages.accountEdit.currentPassword}
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            autoComplete="off" // ブラウザのオートコンプリート機能を無効化
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={onToggleCurrentPassword} edge="end">
                      {showCurrentPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <AppTextField
            label={Messages.accountEdit.newPassword}
            type={showNewPassword ? "text" : "password"}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder={Messages.accountEdit.newPassword}
            value={newPassword}
            autoComplete="off" // ブラウザのオートコンプリート機能を無効化
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={onToggleNewPassword} edge="end">
                      {showNewPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <AppTextField
            label={Messages.accountEdit.newPasswordReinput}
            type={showNewPasswordReinput ? "text" : "password"}
            onChange={(event) => setNewPasswordReinput(event.target.value)}
            placeholder={Messages.accountEdit.newPasswordReinput}
            value={newPasswordReinput}
            autoComplete="off" // ブラウザのオートコンプリート機能を無効化
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={onToggleNewPasswordReinput} edge="end">
                      {showNewPasswordReinput ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <AppButton fullWidth onClick={onCancel}>
            {Messages.buttonName.cancel}
          </AppButton>
          <AppButton fullWidth onClick={() => onUpdate()}>
            {onSubmitButtonName}
          </AppButton>
        </Stack>
      </Paper>
    </Box>
  );
};

export default EditForm;
