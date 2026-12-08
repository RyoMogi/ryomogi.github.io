# 茂木良平公式サイト：GitHub Pages公開用（ryoheimogi.com）

これは**ドメイン設定済みの公開版**です。`noindex,nofollow` は日英12ページから解除済み、検索エンジン用 `robots.txt` も許可設定です。

## 公開方法
1. GitHubの既存サイトのバックアップが取れていることを確認。
2. ZIPを解凍し、**中身をリポジトリのルート**へアップロード。`index.html`、`ja/`、`en/`、`assets/`、`CNAME`、`sitemap.xml` などがルートに並ぶ状態にします。ZIPのままアップロードしません。
3. GitHub → リポジトリ → Settings → Pages → Build and deployment で main ブランチ / (root) を選択。
4. Settings → Pages → Custom domain に `ryoheimogi.com` を登録して Save。ZIPには同じ値の `CNAME` ファイルを含めてあります。
5. Cloudflare → 対象ドメイン → DNS → Records で以下を設定（最初はすべて DNS only / 灰色の雲を推奨）：
   - A @ 185.199.108.153
   - A @ 185.199.109.153
   - A @ 185.199.110.153
   - A @ 185.199.111.153
   - CNAME www ryomogi.github.io
   競合する既存の A / AAAA / CNAME があれば確認してください。`www` と `@` を同じレコード名で混在させないでください。
6. DNSの反映後、GitHub → Settings → Pages で Enforce HTTPS を有効化。Cloudflare側の設定はまず DNS only のままで問題ありません。
7. サイト動作を確認：https://ryoheimogi.com/ja/、https://ryoheimogi.com/en/、各詳細ページ、画像、外部リンク、スマートフォン表示。
8. Google Search Console に `ryoheimogi.com` をドメインプロパティで登録し、CloudflareのDNSへ TXT レコードを追加して所有確認。`https://ryoheimogi.com/sitemap.xml` を送信。

## 注意
- 以前のGitHub Pagesサイトは `/japanese/`、`/publications/` から新サイトへ誘導するページに置き換わります。サイト内で使っていた外部リンクの整理を推奨します。
- GitHub Pagesの公開リポジトリは第三者から閲覧できる場合があります。秘密情報を置かないでください。
- トップ `/` は `/ja/` への転送ページです。検索対象の正規ページは `/ja/` と `/en/` 以下。
- このZIPはHTML主体の静的サイトで、ドメイン登録／DNS操作自体は実施していません。
- 公開後はGitHub PagesのデプロイとURLを確認し、サイトのタイトル、外部リンク、表示をブラウザでチェックしてください。
