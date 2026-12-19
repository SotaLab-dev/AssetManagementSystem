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

/**
 * ダッシュボード画面(ログイン後のトップ画面)。
 *
 * 上段に集計(備品数・ユーザー数・貸出中・故障中)をカードで、
 * 下段に「最近登録された備品」と「お知らせ」を並べて表示する。
 * 現時点ではAPIと接続しておらず、mocks/dashboard.ts のモックデータを表示している。
 * 表示用の画面なので、状態管理や操作は持たない。
 */
const Dashboard = () => {
  return (
    <Stack spacing={4}>
      <Typography variant="h4">{Messages.pageTitle.dashboard}</Typography>

      {/* 集計カード。画面幅が狭いとき(xs)は 1 列、広いとき(md 以上)は 4 列に並べる */}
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

      {/* 一覧エリア。広い画面では「最近登録された備品」と「お知らせ」を左右に並べる */}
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
