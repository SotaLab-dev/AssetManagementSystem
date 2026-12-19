import {
  AppBar,
  Box,
  IconButton,
  Popover,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { DRAWER_WIDTH, HEADER_HEIGHT } from "../../../constants/Layout";
import { AppMode } from "../../../types/AppMode";
import { Info } from "@mui/icons-material";
import { useState } from "react";
import InfoList from "../../common/MenuList/InfoList";
import { Messages } from "../../../constants/Messages";
import { getPermissionLabel } from "../../../constants/Permission";
import { useAuthStore } from "../../../stores/authStore";

type HeaderProps = {
  mode: AppMode;
  sidebarOpen?: boolean;
  onMenuClick?: () => void;
};

/**
 * 画面上部に固定表示するヘッダー。
 *
 * mode によって内容を切り替える。
 * ・MAIN(ログイン後): サイドバーの開閉ボタン・システム名・情報メニュー(アカウント管理/ログアウト)
 * ・LOGIN(ログイン前): システム名のみ(メニューは出さない)
 *
 * @param props.mode        表示モード(AppMode.MAIN / AppMode.LOGIN)
 * @param props.sidebarOpen サイドバーが開いているか。MAIN のときだけ使う
 * @param props.onMenuClick サイドバーの開閉ボタン押下時の処理。MAIN のときだけ使う
 */
const Header = ({ mode, sidebarOpen, onMenuClick }: HeaderProps) => {
  // 情報メニュー(Popover)をどのボタンの位置に表示するかを保持する。
  // null のときは閉じている
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // サイドバーが開いている間は、その幅の分だけヘッダーを右にずらして重ならないようにする。
  // ログイン前の画面にはサイドバーが無いので 0
  const sidebarWidth = mode === AppMode.MAIN && sidebarOpen ? DRAWER_WIDTH : 0;

  const user = useAuthStore((s) => s.user);

  return (
    <AppBar
      position="fixed"
      sx={{
        left: sidebarWidth,
        height: HEADER_HEIGHT,
        justifyContent: "center",
      }}
    >
      {mode === AppMode.MAIN && (
        <Toolbar>
          {/* サイドバーが閉じているときだけ開くボタンを出す。
                        開いているときの閉じるボタンは、サイドバー側に置いている */}
          {!sidebarOpen && (
            <IconButton onClick={onMenuClick} aria-label="サイドバーを開閉">
              <MenuIcon />
            </IconButton>
          )}

          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
            }}
          >
            {Messages.appName}
          </Typography>
          {user && (
            <Typography variant="body2" sx={{ mr: 1 }}>
              {user.accountName}（{getPermissionLabel(user.permissionId)}）
            </Typography>
          )}
          <IconButton onClick={handleClick}>
            <Info />
          </IconButton>

          <Box
            sx={{
              display: "flex",
              flexDirection: "flex-end",
              right: 0,
            }}
          >
            <Popover
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <InfoList />
            </Popover>
          </Box>
        </Toolbar>
      )}
      {mode === AppMode.LOGIN && (
        <Toolbar>
          <Typography variant="h6">{Messages.appName}</Typography>
        </Toolbar>
      )}
    </AppBar>
  );
};

export default Header;
