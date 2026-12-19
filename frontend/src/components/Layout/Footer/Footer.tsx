import { Box, Typography } from "@mui/material";
import { Messages } from "../../../constants/Messages";

/**
 * 画面下部のフッター。
 *
 * コピーライト表記のみを中央に表示する。
 * ログイン後の画面(MainLayout)で、メイン領域の最下部に配置される。
 */
const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="body2">{Messages.footer.footerText}</Typography>
    </Box>
  );
};

export default Footer;
