import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import {
  Checkbox,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Box,
  Dialog,
  Button,
  DialogTitle,
  DialogActions,
  DialogContent,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import StatusChip from "../../components/common/StatusChip";
import type { AssetItem } from "../../types/Asset";
import { Messages } from "../../constants/Messages";

type AssetTableProps = {
  assets: AssetItem[];
  count: number;
  page: number;
  rowsPerPage: number;
  deleteSuccess: boolean;
  informationDialogOpen: boolean;
  onPageChange: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => void;
  onRowsPerPageChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onDelete: (id: string) => void;
  onDeleteDialogClose: () => void;
  selectedAssetIds: string[];
  onSelectAsset: (id: string) => void;
  onSelectAll: () => void;
};

/**
 * 備品一覧のテーブル部品(備品一覧画面で使用)。
 *
 * 備品を 1 行ずつ表示し、行ごとのチェックボックス・編集ボタン・削除ボタンと、
 * 下部のページネーションを備える。
 * データの取得や削除の実行は持たず、表示と操作の通知だけを担当する。
 * 実際の処理は親(Asset 画面)から渡された関数が行う。
 *
 * @param props.assets                表示する備品(現在のページ分のみ)
 * @param props.count                 検索条件に一致した備品の総件数(ページネーション用)
 * @param props.page                  現在のページ番号(0 始まり)
 * @param props.rowsPerPage           1 ページに表示する件数
 * @param props.deleteSuccess         個別削除が成功したか。true のときだけ完了ダイアログを描画する
 * @param props.informationDialogOpen 削除完了ダイアログを開いているか
 * @param props.onPageChange          ページ移動時の処理
 * @param props.onRowsPerPageChange   表示件数の変更時の処理
 * @param props.onDelete              行の削除ボタン押下時の処理。対象の備品ID を渡す
 * @param props.onDeleteDialogClose   削除完了ダイアログを閉じるときの処理
 * @param props.selectedAssetIds      チェックされている備品の ID 一覧
 * @param props.onSelectAsset         行のチェック切り替え時の処理。対象の備品ID を渡す
 * @param props.onSelectAll           ヘッダーのチェック切り替え時の処理(現在のページ全件が対象)
 */
const AssetTable = ({
  assets,
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onDelete,
  onDeleteDialogClose,
  deleteSuccess,
  informationDialogOpen,
  selectedAssetIds,
  onSelectAsset,
  onSelectAll,
}: AssetTableProps) => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
      }}
    >
      <TableContainer
        component={Paper}
        sx={{
          // ページネーションを下に固定し、テーブル部分だけをスクロールさせる
          flex: 1,
          minHeight: 0,
          overflow: "auto",
        }}
      >
        {/* stickyHeader: 行が多くてスクロールしても、見出し行が見えるようにする */}
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                {/* 全選択の状態は、現在のページの行だけを見て決める。
                  全員選択なら「チェック」、一部だけなら「中間(indeterminate)」にする */}
                <Checkbox
                  checked={
                    assets.length > 0 &&
                    assets.every((asset) => selectedAssetIds.includes(asset.id))
                  }
                  indeterminate={
                    assets.some((asset) =>
                      selectedAssetIds.includes(asset.id),
                    ) &&
                    !assets.every((asset) =>
                      selectedAssetIds.includes(asset.id),
                    )
                  }
                  onChange={onSelectAll}
                />
              </TableCell>
              <TableCell
                sx={{
                  backgroundColor: "background.paper",
                }}
              >
                {Messages.assetTable.id}
              </TableCell>
              <TableCell>{Messages.assetTable.assetName}</TableCell>
              <TableCell>{Messages.assetTable.assetCategory}</TableCell>
              <TableCell>{Messages.assetTable.assetStatus}</TableCell>
              <TableCell align="center">
                {Messages.assetTable.operation}
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {assets.length === 0 ? (
              <TableRow>
                {/* colSpan は列数(チェック・ID・備品名・カテゴリ・状態・操作 = 6)に合わせる */}
                <TableCell colSpan={6} align="center">
                  {Messages.assetTable.noDataMessage}
                </TableCell>
              </TableRow>
            ) : (
              assets.map((asset) => (
                <TableRow hover key={asset.id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedAssetIds.includes(asset.id)}
                      onChange={() => onSelectAsset(asset.id)}
                    />
                  </TableCell>
                  <TableCell>{asset.id}</TableCell>

                  <TableCell>{asset.assetName}</TableCell>

                  <TableCell>{asset.category}</TableCell>

                  <TableCell>
                    <StatusChip status={asset.status} />
                  </TableCell>

                  <TableCell align="center" width={120}>
                    <IconButton
                      color="primary"
                      aria-label="編集"
                      onClick={() => {
                        navigate(`/asset/edit/${asset.id}`);
                      }}
                    >
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      color="error"
                      aria-label="削除"
                      onClick={() => onDelete(asset.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={count}
        page={page}
        onPageChange={onPageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={onRowsPerPageChange}
        sx={{
          // 縦に縮まないようにして、常にテーブルの下に表示する
          flexShrink: 0,
        }}
      />

      {/* 個別削除が成功したときだけ描画する完了ダイアログ */}
      {deleteSuccess && (
        <Dialog open={informationDialogOpen} onClose={onDeleteDialogClose}>
          <DialogTitle>
            {Messages.ConfirmDialog.assetDeleteInformation.title}
          </DialogTitle>
          <DialogContent>
            {Messages.ConfirmDialog.assetDeleteInformation.message}
          </DialogContent>
          <DialogActions>
            <Button onClick={onDeleteDialogClose}>
              {Messages.buttonName.close}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

export default AssetTable;
