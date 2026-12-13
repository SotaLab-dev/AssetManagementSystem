import { Card } from "@mui/material";
import AppButton from "../../ui/AppButton";
import useAuth from "../../../pages/Login/hooks/useAuth";
import { useConfirmDialog } from "../ConfirmDialog/ConfirmDialog";
import { useNavigate } from "react-router-dom";
import RoutePath from "../../../constants/Routes";
import { Messages } from "../../../constants/Messages";

const InfoList = () => {
  const navigate = useNavigate();

  const { handleLogout } = useAuth();

  const { showConfirm } = useConfirmDialog();

  const onClickLogout = () => {
    showConfirm({
      title: Messages.ConfirmDialog.logout.titile,
      message: Messages.ConfirmDialog.logout.message,
      onOk: () => {
        // ログアウト処理
        handleLogout();
      },
    });
  };

  const AccountNavigate = () => {
    navigate(RoutePath.accountManage);
  };

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 600,
        padding: 3,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <AppButton onClick={AccountNavigate}>
        {Messages.UserMenu.accountManage}
      </AppButton>
      <AppButton onClick={onClickLogout}>{Messages.UserMenu.logout}</AppButton>
    </Card>
  );
};
export default InfoList;
