import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import type { AssetItem, AssetSearchCondition } from "../../types/Asset";
import { AssetMode } from "../../types/AssetMode";
import api from "../../services/api/axios";

/**
 * 備品の一覧をAPIから取得する。
 * 取得に失敗した場合は、画面が壊れないよう空の一覧を返す。
 *
 * @returns 備品の一覧(失敗時は空配列)
 */
export const GetAssets = async () => {
  try {
    const res = await api.get("/assets");

    if (res.status !== 200) {
      throw new Error("API request failed");
    }

    return res.data;
  } catch (err) {
    console.error("API error", err);
    return [];
  }
};

/**
 * 備品関連の画面(一覧・登録・編集)に共通のレイアウト。
 *
 * 備品の一覧データと検索条件を保持し、配下の画面へ Outlet context として渡す。
 * 画面が切り替わっても一覧と検索条件を共有できるように、各画面の親であるここで持っている。
 * 画面の見た目は持たず、データを渡すだけの役割。
 */
const AssetLayout = () => {
  const location = useLocation();
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [mode, setMode] = useState<AssetMode>(AssetMode.CREATE);

  // 入力中の検索条件。入力欄の表示に使う
  const [searchCondition, setSearchCondition] = useState<AssetSearchCondition>({
    assetName: "",
    category: "",
    status: "",
  });

  // 「検索」ボタンを押した時点で確定した検索条件。一覧の絞り込みに使う。
  // 入力中の条件と分けているのは、入力するたびに一覧が変わらず、
  // ボタンを押したときだけ絞り込まれるようにするため
  const [appliedSearchCondition, setAppliedSearchCondition] =
    useState<AssetSearchCondition>({
      assetName: "",
      category: "",
      status: "",
    });

  // 画面(パス)が切り替わるたびに一覧を取得し直す。
  // 登録・編集のあとに一覧へ戻ったとき、最新の内容を表示するため
  useEffect(() => {
    const fetchAssets = async () => {
      const data: AssetItem[] = await GetAssets();
      setAssets(data);
    };

    fetchAssets();
  }, [location.pathname]);

  return (
    <Outlet
      context={{
        assets,
        setAssets,
        searchCondition,
        setSearchCondition,
        appliedSearchCondition,
        setAppliedSearchCondition,
        mode,
        setMode,
      }}
    />
  );
};

export default AssetLayout;
