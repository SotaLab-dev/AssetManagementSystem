import { useNavigate, useParams } from "react-router-dom";
import AccountForm from "./components/AccountForm";
import RoutePath from "../../constants/Routes";
import useAccountForm from "./hooks/useAccountForm";
import usePasswordVisibility from "./hooks/usePasswordVisibility";
import { useEffect, useState } from "react";
import api from "../../services/api/axios";
import { Messages } from "../../constants/Messages";

type InitialValue = {
  userId: string;
  accountName: string;
};

/**
 * アカウント編集画面。
 *
 * URL の accountId で指定されたアカウントの、アカウント名とパスワードを変更する。
 * 画面の見た目は AccountForm(EDIT モード)に任せ、
 * この画面は編集対象の取得・入力チェック・更新APIの呼び出しを担当する。
 * ユーザーIDは変更できず、表示のみ。
 * 更新後・キャンセル時はアカウント一覧画面へ戻る。
 */
const AccountEdit = () => {
  // 編集対象のアカウントは、URL(/account/edit/:accountId)から特定する
  const { accountId } = useParams();
  const [initialValue, setInitialValue] = useState<InitialValue | null>(null);

  const navigate = useNavigate();

  const handleCancel = () => {
    navigate(RoutePath.accountManage);
  };

  /**
   * 入力内容を確認し、問題がなければアカウント情報を更新する。
   * 更新に成功したらアカウント一覧画面へ戻る。
   *
   * @param accountId 更新対象のアカウントID
   */
  const handleLoginInfoUpdate = async (accountId: string) => {
    try {
      // 入力チェックはAPIを呼ぶ前にフロントでも行い、不正な値で無駄な通信をしないようにする
      if (!accountName.trim()) {
        return;
      }

      if (
        !currentPassword.trim() ||
        currentPassword.length < 8 ||
        currentPassword.length > 64
      ) {
        return;
      }

      if (
        !newPassword.trim() ||
        newPassword.length < 8 ||
        newPassword.length > 64
      ) {
        return;
      }

      if (
        !newPasswordReinput.trim() ||
        newPasswordReinput.length < 8 ||
        newPasswordReinput.length > 64
      ) {
        return;
      }

      const isPasswordCheck = newPassword === newPasswordReinput;

      if (!isPasswordCheck) return;

      // 現在のパスワードも送るのは、本人確認のため(サーバー側で照合される)
      const request = {
        AccountName: accountName,
        currentPassword: currentPassword,
        newPassword: newPassword,
      };
      const res = await api.put(`/auth/edit/${accountId}`, request);

      if (res.status === 200) {
        navigate(RoutePath.accountManage);
      }
    } catch (error) {
      return;
    }
  };

  // 画面を開いたときに、編集対象の現在の値(ユーザーID・アカウント名)を取得して初期表示に使う
  useEffect(() => {
    if (!accountId) return;
    const fetch = async () => {
      const res = await api.get(`/auth/account/${accountId}`);
      setInitialValue({
        userId: res.data.userId,
        accountName: res.data.accountName,
      });
    };
    fetch();
  }, [accountId]);

  const {
    userId,
    accountName,
    setAccountName,
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    newPasswordReinput,
    setNewPasswordReinput,
  } = useAccountForm(initialValue ?? undefined);

  const {
    showCurrentPassword,
    showNewPassword,
    showNewPasswordReinput,
    toggleCurrentPasswordVisibility,
    toggleNewPasswordVisibility,
    toggleNewPasswordReinputVisibility,
  } = usePasswordVisibility();

  // 取得が終わる前にフォームを表示すると、空の値が一瞬表示されてしまうため、取得完了まで待つ
  if (!initialValue) {
    return <div>Loading...</div>;
  }

  return (
    <AccountForm
      mode="EDIT"
      title={Messages.pageTitle.accountEdit}
      onSubmitButtonName={Messages.buttonName.update}
      accountEdit={{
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
        onToggleCurrentPassword: toggleCurrentPasswordVisibility,
        onToggleNewPassword: toggleNewPasswordVisibility,
        onToggleNewPasswordReinput: toggleNewPasswordReinputVisibility,
        onCancel: handleCancel,
        onUpdate: async () => {
          if (!accountId) return;
          await handleLoginInfoUpdate(accountId);
        },
      }}
    />
  );
};

export default AccountEdit;
