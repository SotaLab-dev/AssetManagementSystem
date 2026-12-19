import { useOutletContext } from "react-router-dom";

import RefreshIcon from "@mui/icons-material/Refresh";
import SearchIcon from "@mui/icons-material/Search";

import { Box, Grid, Paper, Stack, Typography } from "@mui/material";

import AppButton from "../../components/ui/AppButton";
import AppSelect from "../../components/ui/AppSelect";
import AppTextField from "../../components/ui/AppTextField";

import {
  assetCategorySearchOptions,
  assetStatusSearchOptions,
} from "../../constants/Asset";
import { type AssetLayoutContext } from "../../types/Asset";
import { Messages } from "../../constants/Messages";

type AssetSearchProps = {
  onSearch: () => void;
  onReset: () => void;
};

/**
 * 備品一覧画面の検索条件入力エリア。
 *
 * 備品名(部分一致)・カテゴリ・状態で一覧を絞り込むための入力欄と、
 * 「検索」「リセット」ボタンを表示する。
 * 入力中の値(searchCondition)は AssetLayout の Outlet context で持っており、
 * 「検索」ボタンを押したときに初めて一覧へ反映される。
 *
 * @param props.onSearch 「検索」ボタン押下時の処理
 * @param props.onReset  「リセット」ボタン押下時の処理(条件を空に戻して全件表示する)
 */
const AssetSearch = ({ onSearch, onReset }: AssetSearchProps) => {
  // 入力中の条件は AssetLayout 側に置いている。
  // 登録・編集画面から一覧へ戻ったときも、入力した条件を保持するため
  const { searchCondition, setSearchCondition } =
    useOutletContext<AssetLayoutContext>();

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={3}>
        <Typography variant="h6">
          {Messages.assetSearchCondition.searchConditionTitle}
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 4 }}>
            <AppTextField
              label={Messages.assetSearchCondition.assetName}
              value={searchCondition.assetName}
              onChange={(event) => {
                // 他の条件(カテゴリ・状態)を消さないよう、前回の値を引き継いで更新する
                setSearchCondition((prev) => ({
                  ...prev,
                  assetName: event.target.value,
                }));
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            {/* 検索用の選択肢には「すべて」が含まれる(登録用の選択肢とは別定義) */}
            <AppSelect
              label={Messages.assetSearchCondition.assetCategory}
              value={searchCondition.category}
              options={assetCategorySearchOptions}
              onChange={(event) => {
                setSearchCondition((prev) => ({
                  ...prev,
                  category: event.target.value,
                }));
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <AppSelect
              label={Messages.assetSearchCondition.assetStatus}
              value={searchCondition.status}
              options={assetStatusSearchOptions}
              onChange={(event) => {
                setSearchCondition((prev) => ({
                  ...prev,
                  status: event.target.value,
                }));
              }}
            />
          </Grid>
        </Grid>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <AppButton startIcon={<SearchIcon />} onClick={onSearch}>
            {Messages.assetSearchCondition.searchButtonName}
          </AppButton>

          <AppButton
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={onReset}
          >
            {Messages.assetSearchCondition.resetButtonName}
          </AppButton>
        </Box>
      </Stack>
    </Paper>
  );
};

export default AssetSearch;
