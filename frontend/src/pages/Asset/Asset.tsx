import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
} from "@mui/material";

import AssetSearch from "./AssetSearch";
import AssetTable from "./AssetTable";
import AssetToolbar from "./AssetToolbar";
import { useAssetList } from "./hooks/useAssetList";

import AppButton from "../../components/ui/AppButton";
import AppSelect from "../../components/ui/AppSelect";
import { assetStatusOptions } from "../../constants/Asset";
import { Messages } from "../../constants/Messages";

/**
 * 備品一覧画面。
 *
 * 上から「ツールバー(新規登録)」「検索条件」「一括操作ボタン」「一覧テーブル」の順に並べる。
 * 一覧でチェックした備品に対して、状態の一括変更と一括削除ができる。
 * 検索・ページング・選択・API呼び出しといったロジックは useAssetList にまとめており、
 * この画面は表示と、フックから受け取った処理の受け渡しだけを担当する。
 * 備品一覧のデータは AssetLayout が取得し、Outlet context 経由で受け取っている。
 */
const Asset = () => {
  const {
    filteredAssets,
    paginatedAssets,
    page,
    rowsPerPage,
    selectedAssetIds,
    isStatusDialogOpen,
    bulkStatus,
    setBulkStatus,
    deleteSuccess,
    informationBulkDialogOpen,
    confirmDialogOpen,
    setConfirmDialogOpen,
    informationDialogOpen,
    handleSearch,
    handleReset,
    handleChangePage,
    handleChangeRowsPerPage,
    handleSelectAsset,
    handleSelectAll,
    handleDelete,
    handleDeleteInformationDialogClose,
    handleBulkDelete,
    handleOpenStatusDialog,
    handleCloseStatusDialog,
    handleBulkStatusChange,
    handleBulkDeleteInformationDialogClose,
    handleBulkDeleteConfirmDialogClose,
  } = useAssetList();

  return (
    <Stack
      spacing={3}
      sx={{
        // テーブル部分だけをスクロールさせるため、画面の高さいっぱいに広げる
        height: "100%",
        // flex の子要素が中身の高さで押し広げられて画面からはみ出すのを防ぐ
        minHeight: 0,
      }}
    >
      <AssetToolbar />

      <AssetSearch onSearch={handleSearch} onReset={handleReset} />

      <Stack
        direction="row"
        sx={{
          justifyContent: "flex-end",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        {/* 対象が選ばれていない状態で一括操作が実行されないよう、選択が 0 件の間は押せなくする */}
        <AppButton
          variant="outlined"
          disabled={selectedAssetIds.length === 0}
          onClick={handleOpenStatusDialog}
        >
          {Messages.buttonName.changeStatus}
        </AppButton>

        {/* 削除は元に戻せないため、いきなり削除せず確認ダイアログを開く */}
        <AppButton
          variant="outlined"
          color="error"
          disabled={selectedAssetIds.length === 0}
          onClick={() => setConfirmDialogOpen(true)}
        >
          {Messages.buttonName.bulkDelete}
        </AppButton>
      </Stack>

      {/* 一括削除の確認ダイアログ */}
      <Dialog
        open={confirmDialogOpen}
        onClose={handleBulkDeleteConfirmDialogClose}
      >
        <DialogTitle>{Messages.ConfirmDialog.assetDelete.title}</DialogTitle>
        <DialogContent>
          {selectedAssetIds.length}件の備品を削除してもよろしいですか？
        </DialogContent>
        <DialogActions>
          <Button onClick={handleBulkDeleteConfirmDialogClose}>
            {Messages.buttonName.close}
          </Button>
          <Button
            onClick={handleBulkDelete}
            color="error"
            // 削除ボタンにフォーカスを当て、Enter キーですぐ実行できるようにする
            autoFocus
          >
            {Messages.buttonName.delete}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={informationBulkDialogOpen}
        onClose={handleBulkDeleteInformationDialogClose}
      >
        <DialogTitle>
          {Messages.ConfirmDialog.assetDeleteInformation.title}
        </DialogTitle>
        <DialogContent>
          {selectedAssetIds.length}件の削除が完了しました。
        </DialogContent>
        <DialogActions>
          <Button onClick={handleBulkDeleteInformationDialogClose}>
            {Messages.buttonName.close}
          </Button>
        </DialogActions>
      </Dialog>

      <Box
        sx={{
          // 残りの高さをテーブルに割り当てる。テーブル内だけでスクロールさせるための指定
          flex: 1,
          minHeight: 0,
          minWidth: 0,
        }}
      >
        <AssetTable
          assets={paginatedAssets}
          onDelete={handleDelete}
          onDeleteDialogClose={handleDeleteInformationDialogClose}
          deleteSuccess={deleteSuccess}
          informationDialogOpen={informationDialogOpen}
          count={filteredAssets.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          selectedAssetIds={selectedAssetIds}
          onSelectAsset={handleSelectAsset}
          onSelectAll={handleSelectAll}
        />
      </Box>

      {/* 状態の一括変更ダイアログ */}
      <Dialog
        open={isStatusDialogOpen}
        onClose={handleCloseStatusDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{Messages.buttonName.changeStatus}</DialogTitle>

        <DialogContent
          sx={{
            // セレクトのラベルが上端で見切れないよう、高さと上余白を確保している
            display: "flex",
            minHeight: 140,
            pt: 2,
            alignItems: "center",
          }}
        >
          <AppSelect
            label={Messages.assetForm.assetStatus}
            value={bulkStatus}
            options={assetStatusOptions}
            onChange={(event) => {
              setBulkStatus(event.target.value);
            }}
          />
        </DialogContent>

        <DialogActions>
          <AppButton variant="outlined" onClick={handleCloseStatusDialog}>
            {Messages.buttonName.cancel}
          </AppButton>

          <AppButton variant="outlined" onClick={handleBulkStatusChange}>
            {Messages.buttonName.change}
          </AppButton>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};
export default Asset;
