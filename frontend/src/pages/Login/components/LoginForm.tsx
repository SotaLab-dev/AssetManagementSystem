import {
  Box,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AppButton from "../../../components/ui/AppButton";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import AppTextField from "../../../components/ui/AppTextField";
import type { LoginProps } from "../../../types/AccountForm";

/**
 * ログインフォームの表示部品(AccountForm の LOGIN モードで使用)。
 *
 * ユーザーID・アカウント名・パスワードの入力欄とログインボタンを、画面中央のカードに表示する。
 * 値の保持や認証処理は持たず、親から渡された値と関数を使うだけの表示専用の部品。
 *
 * @param props.userId           ユーザーIDの入力値
 * @param props.setUserId        ユーザーIDを更新する関数
 * @param props.accountName      アカウント名の入力値
 * @param props.setAccountName   アカウント名を更新する関数
 * @param props.password         パスワードの入力値
 * @param props.setPassword      パスワードを更新する関数
 * @param props.showPassword     パスワードを平文で表示するか
 * @param props.onTogglePassword パスワードの表示/非表示を切り替える処理
 * @param props.onLogin          ログインボタン押下時の処理
 * @param props.title            フォームのタイトル
 * @param props.onSubmitButtonName ログインボタンに表示する文言
 */
const LoginForm = ({
  userId,
  setUserId,
  accountName,
  setAccountName,
  password,
  setPassword,
  showPassword,
  onTogglePassword,
  onLogin,
  title,
  onSubmitButtonName,
}: LoginProps & { title: string; onSubmitButtonName: string }) => {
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
            label="ユーザーID"
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
          />
          <AppTextField
            label="アカウント名"
            value={accountName}
            onChange={(event) => setAccountName(event.target.value)}
          />
          {/* 入力ミスに気づけるよう、右端のアイコンでパスワードの表示/非表示を切り替えられるようにする。
                        autoComplete="off" は、ブラウザのパスワード自動入力を避けるため */}
          <AppTextField
            label="パスワード"
            type={showPassword ? "text" : "password"}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="パスワード"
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

          <AppButton
            fullWidth
            onClick={() => onLogin(userId, accountName, password)}
          >
            {onSubmitButtonName}
          </AppButton>
        </Stack>
      </Paper>
    </Box>
  );
};

export default LoginForm;
