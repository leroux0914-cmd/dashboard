# Moon Sun Clock

月と太陽の装飾時計を、GitHub Pagesでそのまま公開できるHTML/CSS/JavaScriptプロジェクトです。

## 内容

```text
moon-sun-clock-release/
├── index.html
├── style.css
├── app.js
└── README.md
```

## 仕様

- 白 / 黒 / システムテーマ切り替え
- システムテーマは `prefers-color-scheme` に追従
- 盤面が白なら数字・目盛り・針は黒系、盤面が黒なら白系
- 月と太陽の色はテーマ変更に影響されず固定
- 秒針・分針・時針は `requestAnimationFrame` で滑らかに動作
- 外部ライブラリなし
- 画像ファイルなし
- Safari / iPad / Mac向けにそのまま確認可能

## GitHub Pages 公開方法

1. GitHubで新しいリポジトリを作成
2. このフォルダ内の4ファイルをアップロード
3. `Settings` → `Pages`
4. `Build and deployment` の `Source` を `Deploy from a branch`
5. Branchを `main`、Folderを `/root` にして保存
6. 数分後に表示されるURLを開く

## ローカル確認

`index.html` をSafariやChromeで開くだけで確認できます。
