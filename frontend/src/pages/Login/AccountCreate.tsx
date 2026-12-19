import { useNavigate } from "react-router-dom";
import RoutePath from "../../constants/Routes";
import AccountForm from "./components/AccountForm";
import api from "../../services/api/axios";
import useAccountForm from "./hooks/useAccountForm";
import usePasswordVisibility from "./hooks/usePasswordVisibility";
import { useAuthStore } from "../../stores/authStore";
import { PERMISSION_SUPER_ADMIN } from "../../constants/Permission";
import { Messages } from "../../constants/Messages";

/**
 * アカウント登録画面。
 *
 * ユーザーID・アカウント名・パスワード(確認用を含む)を入力して、新しいアカウントを登録する。
 * 画面の見た目は AccountForm(CREATE モード)に任せ、
 * この画面は入力チェックと登録APIの呼び出し、登録後の画面遷移を担当する。
 * 登録後・キャンセル時はアカウント一覧画面へ戻る。
 */
const AccountCreate = () => {
  const {
    userId,
    setUserId,
    accountName,
    setAccountName,
    password,
    setPassword,
    passwordReinput,
    setPasswordReinput,
    permission,
    setPermission,
  } = useAccountForm();

  const {
    showPassword,
    showPasswordReinput,
    togglePasswordVisibility,
    togglePasswordReinputVisibility,
  } = usePasswordVisibility();

  const navigate = useNavigate();

  const handleCancel = () => {
    navigate(RoutePath.accountManage);
  };

  /**
   * 入力内容を確認し、問題がなければアカウントを登録する。
   * 登録に成功したらアカウント一覧画面へ戻る。
   */
  const handleAccountCreate = async () => {
    try {
      // 入力チェックはAPIを呼ぶ前にフロントでも行う。
      // 明らかに不正な値で無駄な通信をしないため。
      // (サーバー側でも同じ検証をしている。フロントの検証だけでは回避できるため)
      if (!userId.trim() || userId.length > 20) {
        return;
      }

      if (!accountName.trim() || accountName.length > 20) {
        return;
      }

      if (password !== passwordReinput) {
        return;
      }

      if (!password.trim() || password.length < 8 || password.length > 64) {
        return;
      }

      const user = useAuthStore((s) => s.user);
      const isSuperAdmin = user?.permissionId === PERMISSION_SUPER_ADMIN;

      // 検証（SuperAdmin のときだけ選択必須）
      if (isSuperAdmin && permission === "") return;

      const request = {
        UserId: userId,
        AccountName: accountName,
        Password: password,
        Permission: isSuperAdmin ? Number(permission) : 0,
      };

      const res = await api.post("/auth/create", request);
      if (res.status != 201) {
        // TODO エラーメッセージの表示方法は要検討
        return;
      }
      navigate(RoutePath.accountManage);
    } catch (error) {
      console.log("API Error");
    }
  };

  return (
    <AccountForm
      mode="CREATE"
      title={Messages.pageTitle.accountCreate}
      onSubmitButtonName={Messages.buttonName.create}
      accountCreate={{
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
        onTogglePassword: togglePasswordVisibility,
        onTogglePasswordReinput: togglePasswordReinputVisibility,
        onCancel: handleCancel,
        onCreate: handleAccountCreate,
      }}
    />
  );
};

export default AccountCreate;
