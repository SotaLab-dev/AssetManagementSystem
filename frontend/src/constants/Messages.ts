export const Messages = {
  appName: "Asset Management System",
  pageTitle: {
    asset: "備品管理",
    assetCreate: "備品登録",
    assetEdit: "備品編集",
    dashboard: "ダッシュボード",
    login: "ログイン",
    accountCreate: "アカウント登録",
    accountEdit: "アカウント編集",
    accountManage: "アカウント一覧",
  },
  buttonName: {
    cancel: "キャンセル",
    close: "閉じる",
    save: "保存",
    ok: "OK",
    change: "変更",
    delete: "削除",
    changeStatus: "状態を変更",
    bulkDelete: "選択した備品を削除",
    newCreate: "新規登録",
    create: "登録",
    update: "更新",
  },
  Loading: {
    loading: "読み込み中...",
  },
  ConfirmDialog: {
    logout: {
      titile: "ログアウト確認",
      message: "ログアウトしますがよろしいですか？",
    },
    assetDelete: {
      title: "削除確認",
      message: "選択した備品を削除してもよろしいですか？",
    },
    assetDeleteInformation: {
      title: "削除通知",
      message: "選択した備品の削除が完了しました。",
    },
    accountDelete: {
      title: "削除確認",
      message: "選択したアカウントを削除してもよろしいですか？",
    },
  },
  UserMenu: {
    accountManage: "アカウント管理",
    logout: "ログアウト",
  },
  statusChip: {
    use: "利用中",
    lend: "貸出中",
    broken: "故障中",
  },
  footer: {
    footerText: "©2026 Asset Management System",
  },
  login: {
    title: "ログイン",
    username: "ユーザー名",
    password: "パスワード",
    loginButton: "ログイン",
    errorMessage: "ユーザー名またはパスワードが正しくありません。",
  },
  accountList: {
    userId: "ユーザーID",
    accountName: "アカウント名",
    permission: "権限",
    operation: "操作",
    noDataMessage: "アカウントがありません。",
    deleteButton: "アカウント削除",
    editButton: "アカウント編集",
    createButton: "アカウント登録",
  },
  accountCreate: {
    userId: "ユーザーID",
    username: "ユーザー名",
    password: "パスワード",
    confirmPassword: "パスワード確認",
    permission: "権限",
    createButton: "作成",
  },
  accountEdit: {
    userId: "ユーザーID",
    username: "ユーザー名",
    currentPassword: "現在のパスワード",
    newPassword: "新しいパスワード",
    newPasswordReinput: "新しいパスワード確認用",
    permission: "権限",
    saveButton: "保存",
  },
  sidebar: {
    dashboard: "Dashboard",
  },
  dashboard: {
    assetCount: "備品数",
    userCount: "ユーザー数",
    lendingCount: "貸出中",
    brokenCount: "故障中",
    recentAssets: "最近登録された備品",
    notices: "お知らせ",
  },
  assetStatusOptions: {
    use: {
      label: "利用中",
      value: "利用中",
    },
    lend: {
      label: "貸出中",
      value: "貸出中",
    },
    broken: {
      label: "故障中",
      value: "故障中",
    },
  },
  assetCategoryOptions: {
    pc: {
      label: "PC",
      value: "PC",
    },
    monitor: {
      label: "モニター",
      value: "モニター",
    },
    smartphone: {
      label: "スマートフォン",
      value: "スマートフォン",
    },
  },
  permissionOptions: {
    view: {
      label: "閲覧",
      value: "0",
    },
    general: {
      label: "一般",
      value: "1",
    },
    manager: {
      label: "マネージャー",
      value: "2",
    },
    admin: {
      label: "管理者",
      value: "3",
    },
    superAdmin: {
      label: "システム管理者",
      value: "4",
    },
  },
  assetForm: {
    assetName: "備品名",
    assetCategory: "カテゴリー",
    assetStatus: "状態",
    managementNumber: "管理番号",
    purchaseDate: "購入日",
    remarks: "備考",
  },
  assetSearchCondition: {
    searchConditionTitle: "検索条件",
    searchButtonName: "検索",
    resetButtonName: "リセット",
    assetName: "備品名",
    assetCategory: "カテゴリー",
    assetStatus: "状態",
  },
  assetTable: {
    id: "ID",
    assetName: "備品名",
    assetCategory: "カテゴリー",
    assetStatus: "状態",
    operation: "操作",
    noDataMessage: "データがありません。",
  },
  validationMessages: {
    assetName: {
      requiredMessage: "備品名は必須です。",
      maxLengthMessage: "備品名は50文字以内で入力してください",
    },
    assetCategory: {
      requiredMessage: "カテゴリーは必須です。",
    },
    managementNumber: {
      requiredMessage: "管理番号は必須です。",
      maxLengthMessage: "管理番号は30文字以内で入力してください",
    },
    remarks: {
      maxLengthMessage: "備品名は200文字以内で入力してください",
    },
  },
  apiErrorMessages: {
    connectionFailed:
      "サーバーに接続できません。ネットワークを確認してください。",
    serverError:
      "サーバーでエラーが発生しました。しばらくしてからやり直してください。",
    unknownError: "予期しないエラーが発生しました。",
  },
};
