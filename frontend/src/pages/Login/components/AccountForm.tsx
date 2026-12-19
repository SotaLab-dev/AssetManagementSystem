import CreateForm from "./CreateForm";
import EditForm from "./EditForm";
import LoginForm from "./LoginForm";
import type {
  AccountCreateProps,
  AccountEditProps,
  LoginProps,
} from "../../../types/AccountForm";

// mode ごとに必要な props が違うため、mode をキーにした「判別可能なユニオン型」にしている。
// これにより、例えば mode="LOGIN" のときに login を渡し忘れるとコンパイルエラーになる。
export type AccountFormProps =
  | {
      mode: "CREATE";
      title: string;
      onSubmitButtonName: string;
      accountCreate: AccountCreateProps;
    }
  | {
      mode: "EDIT";
      title: string;
      onSubmitButtonName: string;
      accountEdit: AccountEditProps;
    }
  | {
      mode: "LOGIN";
      title: string;
      onSubmitButtonName: string;
      login: LoginProps;
    };

/**
 * アカウント関連フォームの入口となる部品。
 *
 * ログイン・アカウント登録・アカウント編集は、画面の構成が似ているため、
 * mode に応じて対応するフォーム(LoginForm / CreateForm / EditForm)を切り替えて表示する。
 * 各画面(Login / AccountCreate / AccountEdit)から使われる。
 *
 * @param props.mode               表示するフォームの種類("CREATE" / "EDIT" / "LOGIN")
 * @param props.title              フォームのタイトル
 * @param props.onSubmitButtonName 実行ボタン(登録・更新・ログイン)に表示する文言
 * @param props.accountCreate      mode が "CREATE" のときのフォーム用データと処理
 * @param props.accountEdit        mode が "EDIT" のときのフォーム用データと処理
 * @param props.login              mode が "LOGIN" のときのフォーム用データと処理
 */
const AccountForm = (props: AccountFormProps) => {
  const { mode, title, onSubmitButtonName } = props;

  // mode の種類を追加したのに、下の switch の対応を忘れた場合に
  // コンパイルエラーで気づけるようにするための関数
  const assertNever = (value: never): never => {
    throw new Error(`未対応のモードです:${value}`);
  };

  switch (mode) {
    case "CREATE":
      return (
        <CreateForm
          {...props.accountCreate}
          title={title}
          onSubmitButtonName={onSubmitButtonName}
        />
      );

    case "EDIT":
      return (
        <EditForm
          {...props.accountEdit}
          title={title}
          onSubmitButtonName={onSubmitButtonName}
        />
      );

    case "LOGIN":
      return (
        <LoginForm
          {...props.login}
          title={title}
          onSubmitButtonName={onSubmitButtonName}
        />
      );

    default:
      return assertNever(mode);
  }
};

export default AccountForm;
