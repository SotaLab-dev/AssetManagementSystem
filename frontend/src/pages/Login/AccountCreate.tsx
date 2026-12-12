import { useNavigate } from "react-router-dom";
import RoutePath from "../../constants/Routes";
import AccountForm from "./components/AccountForm";
import api from "../../services/api/axios";
import useAccountForm from "./hooks/useAccountForm";
import usePasswordVisibility from "./hooks/usePasswordVisibility";
import { useAuthStore } from "../../stores/authStore";
import { PERMISSION_SUPER_ADMIN } from "../../constants/Permission";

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
        setPermission
    } = useAccountForm();

    const {
        showPassword,
        showPasswordReinput,
        togglePasswordVisibility,
        togglePasswordReinputVisibility
    } = usePasswordVisibility();

    const navigate = useNavigate();

    const handleCancel = () => {
        navigate(RoutePath.accountManage);
    }

    const handleAccountCreate = async () => {
        try {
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
            }

            const res = await api.post("/auth/create", request);
            if (res.status != 401) {
                // TODO エラーメッセージの表示方法は要検討
                return;
            }
            navigate(RoutePath.accountManage);
        }
        catch (error) {
            console.log("API Error");
        }
    }


    return (
        <AccountForm
            mode="CREATE"
            title="アカウント登録"
            onSubmitButtonName="登録"
            accountCreate = {{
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
                onCreate: handleAccountCreate
            }}
        />
    );
};

export default AccountCreate;