import { Navigate } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import api from "../services/api/axios";
import { useAuthStore } from "../stores/authStore";
import { Messages } from "../constants/Messages";

type RequireAuthProps = {
  children: ReactNode;
};

export const RequireAuth = ({ children }: RequireAuthProps) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
        setAuthorized(true);
      } catch (error) {
        setUser(null);
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [setUser]);

  if (loading) {
    return <div>{Messages.Loading.loading}</div>;
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
