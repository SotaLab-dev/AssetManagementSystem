import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";

import Footer from "../components/layout/Footer/Footer";
import Header from "../components/layout/Header/Header";
import Sidebar from "../components/layout/Sidebar/Sidebar";
import { useEffect, useState } from "react";
import { AppMode } from "../types/AppMode";
import { useAuthStore } from "../stores/authStore";
import api from "../services/api/axios";

/**
 * ログイン後の画面に共通のレイアウト。
 *
 * ヘッダー・サイドバー・フッターを配置し、中央のメイン領域に各画面(Outlet)を表示する。
 * ダッシュボード・備品管理・アカウント管理などがこの中に表示される。
 */
const MainLayout = () => {
  // サイドバーの開閉は、ヘッダー(開くボタン)とサイドバー(閉じるボタン)の両方から操作するため、
  // 共通の親であるここで状態を持つ
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, [setUser]);

  return (
    <Box
      sx={{
        display: "flex",
        // 画面全体のスクロールは出さず、メイン領域の中だけで内容を扱う
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <Header
        mode={AppMode.MAIN}
        sidebarOpen={sidebarOpen}
        onMenuClick={() => {
          setSidebarOpen((prev) => !prev);
        }}
      />

      <Sidebar
        open={sidebarOpen}
        onMenuClick={() => {
          setSidebarOpen((prev) => !prev);
        }}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: 0,
          minWidth: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-ox",
          overflow: "hidden",
          p: 3,
        }}
      >
        {/* ヘッダーは画面に固定表示で場所を取らないため、同じ高さの空きを作って
                    メイン領域の内容がヘッダーの下に隠れないようにする */}
        <Toolbar
          sx={{
            flexShrink: 0,
          }}
        />
        <Box
          sx={{
            flexGrow: 1,
            minHeight: 0,
            minWidth: 0,
          }}
        >
          <Outlet />
        </Box>

        <Footer />
      </Box>
    </Box>
  );
};

export default MainLayout;
