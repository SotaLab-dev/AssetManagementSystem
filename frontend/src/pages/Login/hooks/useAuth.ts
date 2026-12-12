import { useNavigate } from "react-router-dom";
import Routes from "../../../constants/Routes";
import api from "../../../services/api/axios";
import { useAuthStore } from "../../../stores/authStore";

const useAuth = () => {
    const navigate = useNavigate();
    const setUser = useAuthStore((s) => s.setUser);

    const handleLogin = async (
        userId: string,
        accountName: string,
        password: string
    ) => {
        try {
            if(!userId.trim() || !accountName.trim() || !password.trim()){
                return;
            }

            if (userId.length > 20) {
                return;
            }

            if (accountName.length > 20) {
                return;
            }

            if (password.length < 8 || password.length > 64) {
                return;
            }

            const request = {
                UserId: userId,
                AccountName: accountName,
                Password: password
            }
            const res = await api.post("/auth/login", request);
            if (res.status !== 200) {
                // TODO エラーメッセージの表示方法は要検討
                return;
            }
            
            setUser(res.data);
            navigate(Routes.dashboard);
        }
        catch (error) {
            console.log("API Error");
        }
    };

    const handleLogout = async () => {
        const res = await api.post("/auth/logout");
        if (res.status !== 200) {
            // TODO エラーメッセージの表示方法は要検討
            return;
        }

        setUser(null);
        navigate(Routes.login);
    };
    return {
        handleLogin,
        handleLogout
    }
}

export default useAuth;