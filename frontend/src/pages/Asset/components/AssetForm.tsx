import { Card, CardContent, Stack } from "@mui/material";

import AppButton from "../../../components/ui/AppButton";
import AppSelect from "../../../components/ui/AppSelect";
import AppTextField from "../../../components/ui/AppTextField";
import {
  assetCategoryOptions,
  assetStatusOptions,
  DEFAULT_ASSET_STATUS,
} from "../../../constants/Asset";
import { useState } from "react";
import { maxLength, required, validateForm } from "../../../utils/validation";
import { Messages } from "../../../constants/Messages";
import { MaxValue } from "../../../constants/MaxValue";
import type { AssetItem } from "../../../types/Asset";
import RoutePath from "../../../constants/Routes";

import { useNavigate } from "react-router-dom";
import { AssetMode } from "../../../types/AssetMode";
import api from "../../../services/api/axios";

type AssetFormProps = {
  initialAsset?: AssetItem;
  mode: AssetMode;
  onSave: (asset: AssetItem) => void;
  onCancel: () => void;
};

/**
 * 備品の入力フォーム(登録画面・編集画面で共通使用)。
 *
 * 備品名・カテゴリ・状態・購入日・備考を入力して保存する。
 * mode によって動作が変わる。
 * ・CREATE: 新規登録(POST)。管理番号の欄は表示しない(サーバー側で自動採番されるため)
 * ・EDIT  : 既存備品の更新(PUT)。管理番号は変更不可で表示のみ
 * 保存に成功すると備品一覧画面へ戻る。
 *
 * @param props.initialAsset 編集対象の備品。編集時に入力欄の初期値として使う。登録時は渡さない
 * @param props.mode         フォームの動作(AssetMode.CREATE / AssetMode.EDIT)
 * @param props.onCancel     キャンセルボタン押下時の処理
 */
const AssetForm = ({ initialAsset, mode, onCancel }: AssetFormProps) => {
  const navigate = useNavigate();

  // 編集時は渡された備品の値を、登録時は空(状態は既定値)を初期値にする
  const [id] = useState<string>(initialAsset?.id ?? "");
  const [assetName, setAssetName] = useState<string>(
    initialAsset?.assetName ?? "",
  );
  const [managementNumber] = useState<string>(
    initialAsset?.managementNumber ?? "",
  );
  const [assetCategory, setAssetCategory] = useState<string>(
    initialAsset?.category ?? "",
  );
  const [assetStatus, setAssetStatus] = useState<string>(
    initialAsset?.status ?? DEFAULT_ASSET_STATUS,
  );
  const [purchaseDate, setPurchaseDate] = useState<string | null>(
    initialAsset?.purchaseDate ?? null,
  );

  // 項目名ごとのエラーメッセージ(複数ある場合は配列)
  const [remarks, setRemarks] = useState<string>(initialAsset?.remarks ?? "");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  /**
   * 入力内容を検証し、問題がなければ登録または更新のAPIを呼び出す。
   * 保存に成功したら備品一覧画面へ戻る。
   */
  const handleSave = async () => {
    // 入力チェックはAPIを呼ぶ前に行い、エラーがあれば項目ごとに表示して保存しない
    const validation = validateForm([
      {
        key: "assetName",
        value: assetName,
        validators: [
          (v) =>
            required(v, Messages.validationMessages.assetName.requiredMessage),
          (v) =>
            maxLength(
              v,
              MaxValue.assetName.maxValue,
              Messages.validationMessages.assetName.maxLengthMessage,
            ),
        ],
      },
      {
        key: "assetCategory",
        value: assetCategory,
        validators: [
          (v) =>
            required(
              v,
              Messages.validationMessages.assetCategory.requiredMessage,
            ),
        ],
      },
      {
        key: "remarks",
        value: remarks,
        validators: [
          (v) =>
            maxLength(
              v,
              MaxValue.remarks.maxValue,
              Messages.validationMessages.remarks.maxLengthMessage,
            ),
        ],
      },

      // 項目が増えてもここに追加するだけ
    ]);

    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return; // エラーがあるの で保存しない
    }

    // 管理番号は送らない。登録時はサーバー側で採番し、更新時は変更しないため
    const request = {
      assetName: assetName,
      category: assetCategory,
      status: assetStatus,
      purchaseDate: purchaseDate, // "2024-01-01"
      remarks: remarks,
    };

    try {
      if (mode == AssetMode.CREATE) {
        const res = await api.post("/assets", request);

        if (res.status == 201) {
          navigate(RoutePath.assets);
        } else {
          console.log(res.status);
        }
      } else if (mode == AssetMode.EDIT) {
        const res = await api.put(`/assets/${id}`, request);

        if (res.status == 200) {
          navigate(RoutePath.assets);
        } else {
          console.log(res.status);
        }
      }
    } catch (e) {
      console.error("fetch error", e);
    }
  };

  return (
    <Card>
      <CardContent>
        <Stack spacing={3}>
          {/* maxLength を入力欄にも設定しているのは、上限を超える文字を入力できないようにするため。
                        上限の値は、検証・APIと同じ MaxValue を参照して食い違いを防ぐ */}
          <AppTextField
            label={Messages.assetForm.assetName}
            value={assetName}
            error={!!errors.assetName}
            helperText={errors.assetName}
            slotProps={{
              htmlInput: {
                maxLength: MaxValue.assetName.maxValue,
              },
            }}
            onChange={(event) => {
              setAssetName(event.target.value);
            }}
          />

          <AppSelect
            label={Messages.assetForm.assetCategory}
            value={assetCategory}
            error={!!errors.assetCategory}
            helperText={errors.assetCategory}
            options={assetCategoryOptions}
            onChange={(event) => {
              setAssetCategory(event.target.value);
            }}
          />

          <AppSelect
            label={Messages.assetForm.assetStatus}
            value={assetStatus}
            options={assetStatusOptions}
            onChange={(event) => {
              setAssetStatus(event.target.value);
            }}
          />

          {/* 管理番号は登録時に自動採番されるため、登録画面では表示せず、
                        編集画面でのみ確認用に(変更不可で)表示する */}
          {mode == AssetMode.EDIT && (
            <AppTextField
              label={Messages.assetForm.managementNumber}
              value={managementNumber}
              disabled
              error={!!errors.managementNumber}
              helperText={errors.managementNumber}
              slotProps={{
                htmlInput: {
                  maxLength: MaxValue.managementNumber.maxValue,
                },
              }}
            />
          )}

          <AppTextField
            label={Messages.assetForm.purchaseDate}
            type="date"
            value={purchaseDate ?? ""}
            onChange={(event) => {
              // 日付を消したときは空文字ではなく null にする。
              // APIの購入日は「日付または未設定(null)」で、空文字は受け付けないため
              setPurchaseDate(
                event.target.value === "" ? null : event.target.value,
              );
            }}
          />

          <AppTextField
            label={Messages.assetForm.remarks}
            value={remarks}
            error={!!errors.remarks}
            helperText={errors.remarks}
            slotProps={{
              htmlInput: {
                maxLength: MaxValue.remarks.maxValue,
              },
            }}
            onChange={(event) => {
              setRemarks(event.target.value);
            }}
          />

          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: "flex-end",
            }}
          >
            <AppButton variant="contained" onClick={handleSave}>
              Messages.buttonName.save
            </AppButton>

            <AppButton variant="outlined" onClick={onCancel}>
              Messages.buttonName.cancel
            </AppButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AssetForm;
