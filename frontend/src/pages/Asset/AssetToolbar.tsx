import { Box, Typography } from "@mui/material";

import AppButton from "../../components/ui/AppButton";
import { useNavigate } from "react-router-dom";

import RoutePath from "../../constants/Routes";
import { Messages } from "../../constants/Messages";

/**
 * 備品一覧画面の上部に表示するツールバー。
 *
 * 画面タイトル「備品管理」と、備品登録画面へ移動する「新規登録」ボタンを左右に配置する。
 * 状態は持たず、ボタン押下時に画面遷移するだけの部品。
 */
const AssetToolbar = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 3,
      }}
    >
      <Typography variant="h4">{Messages.pageTitle.asset}</Typography>

      {/* 遷移先のパスは文字列で直書きせず、Routes.ts の定数を使う。
        パスを変更したときに修正漏れが出ないようにするため */}
      <AppButton onClick={() => navigate(RoutePath.assetCreate)}>
        {Messages.buttonName.newCreate}
      </AppButton>
    </Box>
  );
};

export default AssetToolbar;
