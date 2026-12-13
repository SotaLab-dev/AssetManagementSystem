import {
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { dashboardSummary, notices, recentAssets } from "../../mocks/dashboard";
import { Messages } from "../../constants/Messages";

const Dashboard = () => {
  return (
    <Stack spacing={4}>
      <Typography variant="h4">{Messages.pageTitle.dashboard}</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                {Messages.dashboard.assetCount}
              </Typography>

              <Typography variant="h4">
                {dashboardSummary.assetCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                {Messages.dashboard.userCount}
              </Typography>

              <Typography variant="h4">{dashboardSummary.userCount}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                {Messages.dashboard.lendingCount}
              </Typography>

              <Typography variant="h4">
                {dashboardSummary.lendingCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                {Messages.dashboard.brokenCount}
              </Typography>

              <Typography variant="h4">
                {dashboardSummary.brokenCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              {Messages.dashboard.recentAssets}
            </Typography>

            <List>
              {recentAssets.map((asset) => (
                <ListItem key={asset.id}>
                  <ListItemText
                    primary={asset.assetName}
                    secondary={asset.category}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              {Messages.dashboard.notices}
            </Typography>

            <List>
              {notices.map((notice) => (
                <ListItem key={notice.id}>
                  <ListItemText primary={notice.title} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Dashboard;
