# m4rs-get Registry

公式パッケージレジストリ・Webカタログ。公開予定: https://m4rs-get.m4rshal.com/

登録は m4rshal と同一プロジェクトの管理者のみ。外部アップロードは非対応。公的コード署名は省略し、SHA-256検証を必須とする。レジストリ署名方式は未確定。

## 開発

Node.js 22.12 以上。`npm install`、`npm run check`、`npm run build`。生成物は `dist/`。Cloudflare Workers Static Assets または Pages で静的配信する。初期状態ではパッケージ未登録。
