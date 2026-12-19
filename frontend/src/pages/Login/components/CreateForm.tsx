import { Visibility, VisibilityOff } from "@mui/icons-material";
import AppButton from "../../../components/ui/AppButton";
import AppTextField from "../../../components/ui/AppTextField";
import {
  Box,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import type { AccountCreateProps } from "../../../types/AccountForm";
import {
  PERMISSION_SUPER_ADMIN,
  permissionOptions,
} from "../../../constants/Permission";
import AppSelect from "../../../components/ui/AppSelect";
import { useAuthStore } from "../../../stores/authStore";
import { Messages } from "../../../constants/Messages";

/**
 * アカウント登録フォームの表示部品(AccountForm の CREATE モードで使用)。
 *
 * ユーザーID・アカウント名・パスワード・パスワード再入力の入力欄と、
 * キャンセル・登録ボタンを画面中央のカードに表示する。
 * 値の保持や登録処理は持たず、親から渡された値と関数を使うだけの表示専用の部品。
 *
 * @param props.userId                   ユーザーIDの入力値
 * @param props.setUserId                ユーザーIDを更新する関数
 * @param props.accountName              アカウント名の入力値
 * @param props.setAccountName           アカウント名を更新する関数
 * @param props.password                 パスワードの入力値
 * @param props.setPassword              パスワードを更新する関数
 * @param props.passwordReinput          パスワード再入力の入力値
 * @param props.setPasswordReinput       パスワード再入力を更新する関数
 * @param props.showPassword             パスワードを平文で表示するか
 * @param props.showPasswordReinput      パスワード再入力を平文で表示するか
 * @param props.onTogglePassword         パスワードの表示/非表示を切り替える処理
 * @param props.onTogglePasswordReinput  パスワード再入力の表示/非表示を切り替える処理
 * @param props.onCancel                 キャンセルボタン押下時の処理
 * @param props.onCreate                 登録ボタン押下時の処理
 * @param props.title                    フォームのタイトル
 * @param props.onSubmitButtonName       登録ボタンに表示する文言
 */
const CreateForm = ({
  userId,
  setUserId,
  accountName,
  setAccountName,
  password,
  setPassword,
  passwordReinput,
  setPasswordReinput,
  showPassword,
  showPasswordReinput,
  permission,
  setPermission,
  onTogglePassword,
  onTogglePasswordReinput,
  onCancel,
  onCreate,
  title,
  onSubmitButtonName,
}: AccountCreateProps & { title: string; onSubmitButtonName: string }) => {
  const user = useAuthStore((s) => s.user);
  const isSuperAdmin = user?.permissionId === PERMISSION_SUPER_ADMIN;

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
          <AppTextField
            label={Messages.accountCreate.userId}
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
          />
          <AppTextField
            label={Messages.accountCreate.username}
            value={accountName}
            onChange={(event) => setAccountName(event.target.value)}
          />
          <AppTextField
            label={Messages.accountCreate.password}
            type={showPassword ? "text" : "password"}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={Messages.accountCreate.password}
            value={password}
            autoComplete="off"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={onTogglePassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <AppTextField
            label={Messages.accountCreate.confirmPassword}
            type={showPasswordReinput ? "text" : "password"}
            onChange={(event) => setPasswordReinput(event.target.value)}
            placeholder={Messages.accountCreate.confirmPassword}
            value={passwordReinput}
            autoComplete="off" // ブラウザのオートコンプリート機能を無効化
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={onTogglePasswordReinput} edge="end">
                      {showPasswordReinput ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <AppSelect
            label={Messages.accountCreate.permission}
            value={isSuperAdmin ? permission : "0"}
            options={permissionOptions}
            disabled={!isSuperAdmin}
            onChange={(event) => {
              setPermission(event.target.value);
            }}
          />
          <AppButton fullWidth onClick={onCancel}>
            {Messages.buttonName.cancel}
          </AppButton>
          {/*
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={rememberMe}
                                    onChange={(event) =>
                                        setRememberMe(event.target.checked)
                                    }
                                />
                            }
                            label="ログイン状態を保持"
                        />
                    */}
          <AppButton fullWidth onClick={onCreate}>
            {onSubmitButtonName}
          </AppButton>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CreateForm;
