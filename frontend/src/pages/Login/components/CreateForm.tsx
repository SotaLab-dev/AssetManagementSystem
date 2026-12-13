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
