import { Delete } from "@mui/icons-material";
import {
  Box,
  Checkbox,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import RoutePath from "../../constants/Routes";
import { useAccountList } from "./hooks/useAccountList";
import AppButton from "../../components/ui/AppButton";
import { useConfirmDialog } from "../../components/common/ConfirmDialog/ConfirmDialog";
import { useEffect } from "react";
import type { GetAccountInfo } from "../../types/AccountForm";
import { Messages } from "../../constants/Messages";

/**
 * アカウント一覧画面(アカウント管理)。
 *
 * 登録済みアカウントの一覧を表示し、アカウントの登録・編集・削除への入口になる。
 * 行のゴミ箱アイコン、または下部のボタンで操作する。
 * 一覧の取得・選択・削除の処理は useAccountList にまとめている。
 * ヘッダーの情報メニュー(InfoList)から開く。
 */
export const AccountManage = () => {
  const {
    accountList,
    setAccountList,
    selectedAccount,
    getAccounts,
    handleAccountDelete,
    handleSelectAccount,
  } = useAccountList();

  const { showConfirm } = useConfirmDialog();

  const navigate = useNavigate();
  const location = useLocation();

  /**
   * 削除確認ダイアログを表示し、OK が押されたらアカウントを削除する。
   * 削除は取り消せないため、必ず確認を挟む。
   *
   * @param target 削除対象のアカウント
   */
  const onClickDelete = async (target: GetAccountInfo) => {
    try {
      showConfirm({
        title: Messages.ConfirmDialog.accountDelete.title,
        message: `${target.accountName}を削除しますがよろしいですか？`,
        onOk: async () => await handleAccountDelete(target.accountId),
      });
    } catch (error) {
      return;
    }
  };

  // 登録・編集画面から戻ってきたときに最新の一覧を表示するため、画面遷移のたびに取得し直す
  useEffect(() => {
    const fetchAccounts = async () => {
      const data = await getAccounts();
      setAccountList(data);
    };

    fetchAccounts();
  }, [location.pathname]);

  return (
    <Box
      sx={{
        height: "100vh",
      }}
    >
      <Typography variant="h5" align="center">
        {Messages.pageTitle.accountManage}
      </Typography>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                {/* 【要確認】選択できるのは 1 件だけ(編集・削除の対象を 1 つに決めるため)なので、
                                    全選択のチェックは使えないようにしている */}
                <Checkbox checked={false} indeterminate={false} disabled />
              </TableCell>
              <TableCell>{Messages.accountList.userId}</TableCell>
              <TableCell>{Messages.accountList.accountName}</TableCell>
              <TableCell>{Messages.accountList.operation}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* undefined は「まだ取得していない」、空配列は「取得したが 0 件」を表す。
                            両者を区別して、読み込み中と 0 件の表示を出し分けている */}
            {accountList === undefined ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  {Messages.Loading.loading}
                </TableCell>
              </TableRow>
            ) : accountList?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  {Messages.accountList.noDataMessage}
                </TableCell>
              </TableRow>
            ) : (
              accountList?.map((account) => (
                <TableRow hover key={account.accountId}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedAccount === account.accountId}
                      onChange={() => handleSelectAccount(account.accountId)}
                    />
                  </TableCell>
                  <TableCell>{account.userId}</TableCell>
                  <TableCell>{account.accountName}</TableCell>
                  <TableCell>
                    <IconButton
                      color="error"
                      aria-label="削除"
                      onClick={
                        () => onClickDelete(account) // ダイアログ表示
                      }
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 2,
        }}
      >
        {/* 下部の削除・編集ボタンは、チェックで選択した 1 件が対象。未選択のときは何もしない */}
        <AppButton
          onClick={() => {
            if (!selectedAccount) return;

            const target = accountList?.find(
              (account) => account.accountId === selectedAccount,
            );

            if (!target) return;

            onClickDelete(target);
          }}
        >
          {Messages.accountList.deleteButton}
        </AppButton>
        <AppButton
          onClick={() => {
            if (!selectedAccount) return;

            const target = accountList?.find(
              (account) => account.accountId === selectedAccount,
            );

            if (!target) return;

            navigate(`/account/edit/${selectedAccount}`);
          }}
        >
          {Messages.accountList.editButton}
        </AppButton>
        <AppButton onClick={() => navigate(RoutePath.accountSetting)}>
          {Messages.accountList.createButton}
        </AppButton>
      </Box>
    </Box>
  );
};
