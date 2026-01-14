# SDGs11｜家を買うときの選択タイプ診断（静的プロトタイプ）

「あなたが将来、家を買うとき」を舞台に、3つの質問（A/B/C）で住まい選択タイプを判定します。

- 起動画面は `全体マップ.png` を背景
- 「不動産店へ行く」ボタンで `不動産店内.png` に切り替え
- 3問回答後に、最も多い選択（同数は B→A→C 優先）でタイプ判定

## 使い方

このフォルダはビルド不要の静的サイトです。

- `sdgs11-house-quiz/index.html` をブラウザで開いてください。

## itch.io でWeb公開（Chromebookなど他端末にURL共有）

`http://127.0.0.1` のようなローカルサーバー不要で、itch.ioにアップしたURLだけで動く形にできます。

### 1) ファイル構成（超重要）

itch.ioにアップするZIPの **ルート直下** に `index.html` がある必要があります。

ZIPの中身が次になっていることを確認してください：

- `index.html`
- `app.js`
- `styles.css`
- `全体マップ.png`
- `不動産店内.png`

※ 画像2枚は `index.html` と同じ階層（同じフォルダ）に置きます。

### 2) アップロード手順（itch.io）

1. itch.ioで新規プロジェクトを作成
2. 「Kind of project」を **HTML** にする
3. 「Upload files」から上の構成の **ZIP** をアップロード
4. 「This file will be played in the browser」をON（または同等の設定）
5. 画面サイズが合わなければ「Embed options」で調整
6. 公開（Publish）するとURL共有できます

### 3) よくあるハマり

- ZIPの中が `sdgs11-house-quiz/index.html` のように“フォルダが1枚かぶってる”と起動しません（`index.html` をZIP直下へ）。
- 画像ファイル名が違うと背景が表示されません（`全体マップ.png` / `不動産店内.png`）。

## 画像について

背景画像は、このフォルダの1つ上（プロジェクトルート）にある以下を参照します。

- `全体マップ.png`
- `不動産店内.png`

パスは `sdgs11-house-quiz/app.js` の `ASSETS` で指定しています。
