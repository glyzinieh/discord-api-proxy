# Discord API Proxy Worker

Cloudflare Workers 上で動く、Discord API へのシンプルなプロキシです。

Worker の URL に `/api/v10/...` のようなパスでリクエストすると、
そのまま `https://discord.com` の同じパスに転送されます。

## 構成

```
src/index.js   プロキシ本体
wrangler.toml  Wrangler 設定
package.json   開発依存（wrangler）
```

## デプロイ手順（Windows / PowerShell）

Cloudflare ダッシュボードのアップローダーは JS ファイル単体の Worker に対応していないため、
Wrangler（Cloudflare 公式 CLI）でデプロイします。

### 前提
Node.js が入っていること。入っているかは PowerShell で確認します。

```
node -v
npm -v
```

バージョンが表示されなければ https://nodejs.org/ から LTS 版をインストールしてください。

### 1. このフォルダで PowerShell を開く
エクスプローラーでこのフォルダを開き、アドレスバーに `powershell` と入力して Enter。
（または PowerShell で `cd` してこのフォルダへ移動）

### 2. Wrangler を入れる（初回のみ）
```
npm install
```

### 3. Cloudflare にログイン（初回のみ）
```
npx wrangler login
```
ブラウザが開くので、デプロイ先の Cloudflare アカウントで許可してください。

### 4. デプロイ
```
npx wrangler deploy
```

成功すると Worker の URL が表示されます。ブラウザで開いて動作を確認してください。

## ローカルで試す

```
npx wrangler dev
```

http://localhost:8787 で確認できます。

## うまくいかないとき
- 別アカウントに入ってしまった → `npx wrangler logout` してから再ログイン
- エラー文が出た → そのまま検索するか、Cloudflare のドキュメントを確認してください

## Worker 名の変更

`wrangler.toml` の `name` を変更すると Worker 名が変わります。
デプロイ済み Worker の名前を変えたい場合は、新しい名前でデプロイしてから
古い Worker をダッシュボードから削除してください。
