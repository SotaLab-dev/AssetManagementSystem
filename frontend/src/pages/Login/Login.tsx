import { Messages } from "../../constants/Messages";
import AccountForm from "./components/AccountForm";
import useAccountForm from "./hooks/useAccountForm";
import useAuth from "./hooks/useAuth";
import usePasswordVisibility from "./hooks/usePasswordVisibility";

/**
 * ログイン画面。
 *
 * ユーザーID・アカウント名・パスワードを入力してログインする。
 * 入力値の保持・パスワードの表示切り替え・認証処理はそれぞれフックに任せ、
 * 画面の見た目は AccountForm(LOGIN モード)に任せている。
 * この画面は、それらをつなぐ役割だけを持つ。
 * AuthLayout 配下に表示され、ログインに成功するとダッシュボードへ遷移する。
 */
const Login = () => {
  const {
    userId,
    setUserId,
    accountName,
    setAccountName,
    password,
    setPassword,
  } = useAccountForm();

  const { showPassword, togglePasswordVisibility } = usePasswordVisibility();

  const { handleLogin } = useAuth();

  return (
    <AccountForm
      mode="LOGIN"
      title={Messages.pageTitle.login}
      onSubmitButtonName={Messages.login.loginButton}
      login={{
        userId,
        setUserId,
        accountName,
        setAccountName,
        password,
        setPassword,
        showPassword,
        onTogglePassword: togglePasswordVisibility,
        onLogin: () => handleLogin(userId, accountName, password),
      }}
    />
  );
};

export default Login;
