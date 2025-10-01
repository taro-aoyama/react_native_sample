# React Native + Expo 学習用サンプルアプリ

React NativeとExpoの基本機能を網羅した学習用サンプルプロジェクトです。バックエンドAPIは不要で、スタンドアロンで動作します。

## 📱 含まれる機能

このサンプルアプリには、以下のReact Nativeの基本機能が含まれています：

### 1. ナビゲーション
- **React Navigation**: Bottom Tab Navigator と Stack Navigator
- 画面遷移とパラメータの受け渡し
- ネストされたナビゲーション構造

### 2. UIコンポーネント
- Text, View, Image
- Button, TouchableOpacity, Pressable
- Switch, ActivityIndicator
- Alert, Modal

### 3. 状態管理
- **useState**: 基本的な状態管理
- **useEffect**: ライフサイクルとサイドエフェクト
- タイマー実装
- オブジェクトと配列の状態管理

### 4. フォーム入力
- TextInput（シングル・マルチライン）
- バリデーション実装
- エラーハンドリング
- KeyboardAvoidingView

### 5. リスト表示
- **FlatList**: 大量データの効率的な表示
- **SectionList**: セクション分けされたリスト
- Pull to Refresh
- アイテムの追加・削除

### 6. 画像とカメラ
- **expo-image-picker**: 画像選択とカメラ撮影
- 権限リクエスト
- 画像のトリミング
- 複数画像の選択

### 7. ローカルストレージ
- **AsyncStorage**: キー・バリュー形式のデータ永続化
- CRUD操作（作成、読み取り、更新、削除）
- 複数データの一括処理

### 8. アニメーション
- **Animated API**: 様々なアニメーション
  - フェードイン/アウト
  - スケール変換
  - 移動（Translation）
  - 回転
  - スプリングアニメーション
  - ループアニメーション
  - 複合アニメーション

## 🚀 セットアップ

### 必要な環境
- Node.js 18以上（推奨: 20.x）
- npm または yarn
- Expo Go アプリ（iOS/Android）

### インストール

```bash
# プロジェクトディレクトリに移動
cd expo-learning-sample

# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm start
```

### 実行方法

開発サーバーが起動したら：

1. **iOSシミュレータ**: `i` キーを押す
2. **Androidエミュレータ**: `a` キーを押す
3. **実機**: Expo Goアプリで表示されるQRコードをスキャン

## 📁 プロジェクト構造

```
expo-learning-sample/
├── App.tsx                      # アプリのエントリーポイント
├── src/
│   ├── navigation/              # ナビゲーション設定
│   │   └── AppNavigator.tsx    # メインナビゲーター
│   ├── screens/                 # 各画面コンポーネント
│   │   ├── HomeScreen.tsx      # ホーム画面
│   │   ├── UIComponentsScreen.tsx
│   │   ├── StateManagementScreen.tsx
│   │   ├── FormScreen.tsx
│   │   ├── ListScreen.tsx
│   │   ├── ImageCameraScreen.tsx
│   │   ├── StorageScreen.tsx
│   │   └── AnimationScreen.tsx
│   ├── components/              # 再利用可能なコンポーネント
│   ├── utils/                   # ユーティリティ関数
│   └── types/                   # TypeScript型定義
├── package.json
├── tsconfig.json
└── README.md
```

## 📚 学習ポイント

### 初心者向け
1. まずは `HomeScreen.tsx` を見て、画面構成を理解しましょう
2. `UIComponentsScreen.tsx` で基本的なコンポーネントを学びましょう
3. `StateManagementScreen.tsx` で状態管理の基礎を学びましょう

### 中級者向け
1. `FormScreen.tsx` でフォームとバリデーションを学びましょう
2. `ListScreen.tsx` で効率的なリスト表示を学びましょう
3. `StorageScreen.tsx` でデータの永続化を学びましょう

### 上級者向け
1. `AnimationScreen.tsx` で高度なアニメーションを学びましょう
2. ナビゲーション構造をカスタマイズしてみましょう
3. 独自のコンポーネントを作成してみましょう

## 🛠 使用技術

- **React Native**: 0.81.4
- **Expo**: SDK 52
- **TypeScript**: 最新版
- **React Navigation**: v6
  - @react-navigation/native
  - @react-navigation/native-stack
  - @react-navigation/bottom-tabs
- **AsyncStorage**: @react-native-async-storage/async-storage
- **Image Picker**: expo-image-picker
- **Camera**: expo-camera
- **Icons**: @expo/vector-icons

## 💡 カスタマイズのヒント

### 新しい画面を追加する

1. `src/screens/` に新しいファイルを作成
2. `AppNavigator.tsx` にルートを追加
3. 必要に応じてタブやスタックに組み込む

### スタイルを変更する

各画面ファイルの下部にある `styles` オブジェクトを編集してください。

### 新しい機能を追加する

```bash
# パッケージのインストール例
npm install パッケージ名

# Expoの機能をインストール
npx expo install expo-パッケージ名
```

## 🔧 トラブルシューティング

### キャッシュをクリアして起動

```bash
npm start -- --clear
```

### 依存関係の再インストール

```bash
rm -rf node_modules
npm install
```

### iOS/Androidビルドの問題

```bash
npx expo prebuild --clean
```

## 📖 参考リンク

- [React Native公式ドキュメント](https://reactnative.dev/)
- [Expo公式ドキュメント](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Icons](https://icons.expo.fyi/)

## 🎯 次のステップ

このサンプルアプリで基礎を学んだ後は：

1. **API連携**: fetch や axios を使ってバックエンドAPIと通信
2. **状態管理ライブラリ**: Redux, Zustand, Recoil などを導入
3. **認証機能**: ログイン・ログアウト機能の実装
4. **プッシュ通知**: Expo Notifications の導入
5. **テスト**: Jest, React Native Testing Library でテスト作成
6. **ビルド**: EAS Build でアプリをビルド・配布

## 📝 ライセンス

このプロジェクトは学習用サンプルです。自由に使用・改変してください。

## 🤝 貢献

バグ報告や改善提案は大歓迎です！

---

Happy Coding! 🚀
