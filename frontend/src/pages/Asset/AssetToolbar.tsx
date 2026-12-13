import { Box, Typography } from "@mui/material";

import AppButton from "../../components/ui/AppButton";
import { useNavigate } from "react-router-dom";

import RoutePath from "../../constants/Routes";
import { Messages } from "../../constants/Messages";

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

      <AppButton onClick={() => navigate(RoutePath.assetCreate)}>
        {Messages.buttonName.newCreate}
      </AppButton>
    </Box>
  );
};

export default AssetToolbar;
