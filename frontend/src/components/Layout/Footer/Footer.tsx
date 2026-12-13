import { Box, Typography } from "@mui/material";
import { Messages } from "../../../constants/Messages";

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
