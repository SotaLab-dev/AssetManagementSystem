import axios from "axios";
import { Messages } from "../../constants/Messages";

// ステータスコードごとの既定メッセージ
const defaultMessages: Record<number, string> = {
    400: "入力内容に誤りがあります。",
    401: "認証に失敗しました。再度ログインしてください。",
    403: "この操作を行う権限がありません。",
    404: "対象のデータが見つかりません。",
};

/**
 * エラーから画面に表示するメッセージを作る。
 *
 * @param error     catch で受け取ったエラー
 * @param overrides ステータスコードごとの画面固有メッセージ（既定メッセージより優先）
 */
export const getApiErrorMessage = (
    error: unknown,
    overrides: Partial<Record<number, string>> = {},
): string => {
    if (axios.isAxiosError(error)) {
        // response が無い = サーバーに届いていない
        // （バックエンド停止・ネットワーク断・CORS エラーなど）
        if (!error.response) {
            return Messages.apiErrorMessages.connectionFailed;
        }

        const status = error.response.status;

        // 画面固有のメッセージを最優先
        const override = overrides[status];
        if (override) return override;

        // 次にステータスコードごとの既定メッセージ
        const defaultMessage = defaultMessages[status];
        if (defaultMessage) return defaultMessage;

        // 5xx はまとめてサーバーエラー扱い
        if (status >= 500) {
            return Messages.apiErrorMessages.serverError;
        }
    }

    // axios 以外の例外（コードの不具合など）や、上記に当てはまらないステータス
    return Messages.apiErrorMessages.unknownError;
};