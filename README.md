# SO-KUMA Labs Pages

SO-KUMA Labs の公式サイトを公開するための GitHub Pages リポジトリです。

公開URL:

- [https://www.so-kuma.com](https://www.so-kuma.com)

## Structure

- `index.html`: トップページ
- `privacy/index.html`: プライバシーポリシー
- `support/index.html`: サポートページ
- `styles.css`: 共通スタイル
- `favicon.svg`: サイトアイコン

## アプリごとの紹介ページ

アプリ一覧（`/apps/`）とは別に、アプリごとの紹介ページを置きます。検索や記事から来た人に、そのアプリだけを説明してストアへ送るためのページです。

- `/batting-log/`：野球打率ノート（2026-12-14 追加）。打率・出塁率・長打率・OPS の計算ツール付き。入力はページの中だけで計算し、どこにも送りません
- `/starting-xi/`：Starting XI（2026-12-14 追加）。5人制〜11人制・フットサルのフォーメーションを図で見られるツール付き（一覧はアプリの FormationPresets と同じ。アプリ側を変えたらここも直す）（Umami には最初に使ったときの `formation_used` を送ります）
- `/baseball-order/`：野球オーダー表（2026-12-14 追加）。オーダー表を作って A4 で印刷できるツール付き。入力はどこにも送らず、保存もしません（Umami には最初に入力したときの `order_tool_used` と、印刷を押したときの `order_print` を送ります）
- `/bowling-note/`（スコア計算ツール付き）、`/volley-scoreboard/`（ブラウザで使える得点板付き）、`/dartlog/`（ダブルアウトのアレンジ表付き）、`/motiontag/`、`/kansen-album/`（2026-12-14 追加）。機能の説明はストアのスクリーンショットに書いてある範囲だけ。ツールの入力は送信も保存もしません
- `/live-log-apps-android/`：2026-12-25 に取り下げた記事のアドレス。`/past-live-record/` へ送るだけのページです
- 記事：`/past-live-record/`（昔のライブの参戦記録をまとめて残す方法、2026-12-25 追加）。手順・無料の範囲・対応OSは観戦アルバムの実装で確かめた内容だけを書きます。アプリを変えたらここも直します。ストアのリンクの流入元は `ct=article_past-live-record` / `utm_campaign=article_past-live-record`、Umami の `store_click` の `from` は `article_hero` / `article_footer` です
- **他社のアプリの名前・機能・評価・料金を並べた比較は、サイトのどこにも載せません**（2026-12-25）。記事は自分のアプリと使い方の話だけで書きます
- 記事の見た目：上部は紹介ページと同じ `lp.css` の `.hero`（アイコン・見出し・短い説明・ストアボタン・画面の切り替え）を使います。目的別カード・○△×の比較表・画面つきの手順など記事だけの部品は `article.css` に置き、記事どうしで共有します。他社アプリの画面やアイコンは使いません
- 記事：`/bowling-average-score/`（ボウリングの平均スコアの目安、2026-12-25 追加）。数字は出典のあるものだけを使い、出典を記事の最後に載せます。ボウリング場などの店名は書きません。ストアのリンクの流入元は `ct=article_bowling-average` / `utm_campaign=article_bowling-average`、Umami の `store_click` の `from` は `article_hero` / `article_footer`、紹介ページへのリンクは `article_link` です。上部・よくある質問・最後の案内は紹介ページと同じ `lp.css` の部品、図はページの中のスタイルで作っています
- Starting XI の外国語ページ：`/soccer-lineup-maker/`（英語）、`/escalacao-futebol/`（ポルトガル語・ブラジル）、`/alineacion-futbol/`（スペイン語）、`/composition-foot/`（フランス語）、`/fussball-aufstellung/`（ドイツ語）、`/formazione-calcio/`（イタリア語）。日本語の `/starting-xi/` を元に作った訳で、4ページを hreflang でつないでいます。日本語ページを直したら、この3ページも合わせて直すこと（2026-12-14 追加）
- 野球打率ノートの外国語ページ：`/batting-average-calculator/`（英語）、`/batting-log-ko/`（韓国語）。日本語の `/batting-log/` の訳で、3ページを hreflang でつないでいます（2026-12-15 追加）
- そのほかの外国語ページ（2026-12-15 追加）：`/baseball-lineup-card/`・`/baseball-lineup-ko/`（野球オーダー表の英語・韓国語）、`/volleyball-scoreboard/`（バレーボール得点板の英語）、`/darts-checkout-calculator/`（ダーツログの英語）、`/video-form-analysis/`（モーションタグの英語）。どれも日本語ページの訳で、hreflang でつないでいます。日本語ページを直したら訳のページも直すこと
- スペイン語：`/calculadora-promedio-bateo/`（打率ノート）、`/alineacion-beisbol/`（オーダー表）、`/marcador-voleibol/`（バレー）、`/cierres-dardos/`（ダーツ）。ポルトガル語：`/placar-volei/`（バレー）（2026-12-15 追加）
- 画像の切り替えと、画面の一覧をゆっくり横に流す動きの共通スクリプトは `lp.js`。画面の一覧は中身を複製してつなぎ目なく流し、マウスを載せている間は止まります。動きを減らす設定の端末では流さず、手で横にスクロールできます
- 共通スタイルは `lp.css`。色はページの `body` のクラスで差し替えます。外部フォントは使いません
- ストアのリンクには流入元を付けます。App Store は `ct=lp_<アプリID>`、Google Play は `utm_source=so-kuma_lp` / `utm_medium=lp` / `utm_campaign=lp_<アプリID>`
- Umami には `store_click`（`from` は `lp_hero` / `lp_footer`）と、計算ツールを最初に使ったときの `calc_used` を送ります
- 入力の動画は `batting-log/input-demo.mp4`（あれば `input-demo.webm` も）を置くと、画像と入れ替わって自動再生されます（無音・ループ、画面に入ったときだけ再生）。ファイルがなければ画像のままです
- ページを足したら `sitemap.xml` と `scripts/build.mjs` のコピー対象にも足します
- `lp.css`・`lp.js`・`article.css` を変えたら `npm run stamp` を実行します。ページ側の読み込みに、中身から作った版の印（`?v=…`）が付きます。印がないと、ブラウザに残った古いファイルと新しいページが混ざって表示が崩れます。`npm run build` は印が古いと失敗します
- アプリ一覧のカードから紹介ページへリンクするには、`catalog.json` のアプリに `landing: {"ja": "../batting-log/"}` のように言語ごとのパスを入れます（その言語の表示のときだけ「くわしく見る」が出ます）
- SNSやLINEで共有したときの画像は `batting-log/og.jpg`（1200×630）。WebP は表示されない場合があるので JPEG にしています
- Umami には、ページ内リンクの `lp_nav`、よくある質問を開いたときの `faq_open`、一覧からの `landing_click` も送ります

## Deployment

このリポジトリは GitHub Pages の `main` ブランチ `/ (root)` から配信する前提です。

## Apps showcase

`/apps/` はビルド不要で GitHub Pages の root 配信に追加できる静的ページです。
トップ・Privacy・Support の既存導線を維持し、ナビゲーションに Apps を追加しています。
外部フォント・Cookie・個人情報収集は追加していません。アクセス解析は、Cookie を使わない Umami（下記）だけを入れています。

### ストアでの流入元の計測

ページには解析タグを入れず、ストアのリンクに流入元を付けて、ストア側でインストール数を見ます（`apps/state.mjs` の `campaignStoreUrl`）。

- App Store: `pt=122938945`（開発者アカウント共通の提供元トークン）と `ct=apps_<紹介元のID>` を付けます。App Store Connect の「アプリ分析 → 獲得 → キャンペーン」で見ます。
- Google Play: `referrer` に `utm_source=so-kuma_apps` / `utm_medium=apps_page` / `utm_campaign=apps_<紹介元のID>` を付けます。Play Console の「ユーザー獲得レポート」で見ます。
- 紹介元のIDは `from` を `catalog.json` の `id` / `aliases` で解決した値です。`from` がない、または一覧にないアプリから来たときは `apps_direct` になります。
- 記事やSNSからのリンクは `?app=<アプリID>&ref=note&lang=ja` の形にします。`app` のアプリが一覧の先頭（ストアボタン付き）に来て、ページもそのカードの位置で開きます。キャンペーンは `note_<アプリID>`（例: `note_starting-xi`）になり、Umami の `store_click` にも `ref` が付きます。`ref` は `note`・`zenn`・`x`・`threads` だけを受け付けます
- 一覧ページを開いた回数は、各アプリ側の Analytics（設定画面のタップのイベント）で見ます。

### サイトのアクセス解析（Umami）

- 全ページに Umami（Cookie なし、Hobby プラン、データは米国、保存は6か月）のタグを入れています。`data-domains="www.so-kuma.com"` なので、ローカルのプレビューでは送りません
- ストアのボタンには `store_click` イベントを付けています（`apps/state.mjs` の `storeClickData`）。値は `app`・`store`（ios / android）・`lang`・`from`（紹介元、なければ direct）・`region`（jp_only / global）だけです
- 日本でしか配信していないアプリ（`regions: ["JP"]`。2026-11-20 時点でボウリングノートと観戦アルバム）も一覧に出し、日本語以外の表示では「Japan only」などを添えます。日本語以外のページからの `region=jp_only` のタップ数を、海外のニーズの目安にします
- 6か月より前のデータは消えるので、判断に使う数字は数か月ごとに書き出します
- プライバシーポリシーの「5. 外部サービス」に記載しています

2026-11-17 にデザインを刷新しました。初めて来た人に「SO-KUMA」が何か伝わるよう、ヒーローに
「スポーツの記録と上達を、もっと手軽に。」という見出しと、SO-KUMA Labs が何を作っているかの一文、全アプリのアイコンを置いています（文言は `catalog.json` の `ui.*.title` / `eyebrow` / `intro`）。
一覧は同じ大きさのカードのグリッド（PC 3列・タブレット 2列・スマホ 1列）。各カードは実スクリーンショット → アイコン・名前・カテゴリ・対応OS → 用途の一文 → ストア導線の順です。
表示順は `apps` 配列の順（2026-11-17 時点は伸びている順：サッカー → 野球打率ノート → 野球オーダー表 → モーションタグ → ダーツログ → ボウリングノート）。
観戦アルバム（`kansen-album`）はスポーツの上達向けではないので、カテゴリ「その他」（`OTHER`）で最後に置いています（2026-11-20 追加。画像は手元のストア用画像 `~/AppStoreAssets/kansen_album/1.0.0/release/android` から作成）。

バレーボール得点板（`volley-scoreboard`、カテゴリ `VOLLEYBALL`）は観戦アルバムのすぐ上に置いています（2026-11-21 追加、App Store は 2026-11-22 に追加）。画像は sports_scoreboard の `docs/store/screenshots/<言語>/play-phone`（Google Play の7枚。iOS だけの連携の画面は入れない）から、日本語・英語・スペイン語・ポルトガル語（ブラジル）の4言語分を作成しています。

ストアの審査待ちのアプリは `upcomingStores: ["ios"]` のようにすると、リンクの代わりに「App Store 版も近日公開」と出し、並び順も変えません。公開されたら `stores` にリンクを足し、`upcomingStores` を外してください（リンクがあると近日公開の表示は自動で消えます）。
ただし見ている端末（`platform` またはUAから推定）のストアに出ていないアプリは、順番を保ったまま末尾に回します。
`newUntil`（YYYY-MM-DD）を入れたアプリは、その日まで名前の下に「NEW」を出します（ボウリングノートは 2027-01-31 まで）。
カテゴリの絞り込みボタン（URLには残さない表示上の切替）、ダークモード、追従ヘッダーに対応しています。
スクリーンショットは何枚でも登録できます。カードでは2枚ずつ見え、3枚以上なら左右ボタン（PC）・横スワイプ（スマホ）と「n / 全体」の表示が出ます。画像をタップすると全画面の拡大表示になり、左右キー・スワイプで全枚数を送れます（Esc・×で閉じる）。
紹介元カードはストアボタンを省いて上部に横長で表示します。将来のアプリも同じデータ形式で追加できます。

ボウリングノート（`bowling-note`）は 2026-11-17 に Android、2026-11-19 に iOS で公開されました。iOS のリンク（id6832171984）は 2026-11-19 に公式ストアの掲載で確認して追加しました。
アプリ側（`bowling_note/lib/app/app_links.dart`）は既に `/apps/?from=bowling-note` を開くので、紹介元表示がそのまま有効になります。

### Local build / preview

Node.js と Python 3 を使用します。依存パッケージのインストールは不要です。

```sh
npm test
npm run build
npm run preview
```

プレビュー: `http://127.0.0.1:5190/apps/?lang=ja`。既存の5188ポートは使用しません。
`dist/` は検証用の生成物で Git 管理対象外です。GitHub Pages は引き続き `main` / root 配信です。
公開は承認後に既存 `main` へ通常のpushで行います。GitHub Pagesの既存ビルド・デプロイが起動します。
このサイトのために別のホスティングや独自CIを追加する必要はありません。

### 新しいアプリを追加する

1. `apps/assets/<stable-id>/` に、公開用のアイコンと個人情報のないスクリーンショットを追加。
2. `apps/catalog.json` の `apps` 配列に1件追加（並び順がそのまま表示順）。`id` は変更しない固定ID、`aliases` は既存アプリから送られる識別子、`copy` は言語ごとの `name` / `description`、`stores` は確認済みの `ios` / `android` HTTPS URL（片方だけでも可）。`screenshots` は未用意なら `{}` にするとアイコン表示になります。新しいカテゴリは全言語の `ui.*.categories` にも追加。
3. `icon` と `screenshots` は `apps/` からの相対パス。`category` は既存カテゴリか任意の表示文字列。
4. `npm test` と `npm run build`、スマホ/PCプレビューを確認。紹介元アプリ側の一覧変更は不要。

新作追加はデータと画像だけで完結します。公開できないストア・画像は記載しないでください。
DartLog の iOS リンクは、App Store 公開後の 2026-11-13 に公式ストア情報（id6809090345）で確認して追加しました。
ストアボタンは Apple / Google の公式バッジで、`apps/assets/badges/app-store/<lang>.svg` と `apps/assets/badges/google-play/<lang>.png` に言語別に置いています（2026-11-13 取得）。
出典は Apple が `toolbox.marketingtools.apple.com`（黒、英国英語は US-UK 共通版、アラビア語は `ar-ar`、ベンガル語は `bn-in`）、Google が `play.google.com/intl/en_us/badges/`（ポルトガル語は `pt`）。
バッジは改変せず、Apple は高さ40px＋高さの1/4の余白、Google は PNG に含まれる余白ごと 54px で表示し、ページ下部に商標表記を置いています。
言語を追加するときは両方のバッジを同じ名前で追加してください（なければ英語版になり、`npm test` / `npm run build` で検査されます）。
`apps/sources.json` は今回の公式ストア照合記録（2026-10-07）です。更新時の出典記録に使えますが実行時のデータではありません。

### 翻訳

UI 文言は `catalog.json` の `ui`、言語選択肢は `languages`、アプリ紹介は各 `copy` で一元管理します。
現在は18の言語・地域選択です：ja, en, en-GB, es, ko, zh-TW, zh-CN, ar, bn, de, fr, id, it, pt, pt-BR, tr, nl, pl。
Starting XI の現行コードは17ロケール。generic zh / zh-Hans は Web の zh-CN、zh-Hant は zh-TW に整理しました。
これはWebの表示言語です。全アプリが18言語対応しているという宣伝ではありません。
アプリごとの確認済みコード言語と公開iOSメタデータは `verifiedAppLocales` に分けて記録しています。
Starting XI の公開iOS掲載は7言語コードで、現行開発コードの17ロケールと同一視しません。

既存5言語の紹介翻訳を保持し、Starting XI は `release_notes/2.4.0/store_text.md`、
DartLog は `firstRunHomeDescription` の既存 ARB を再利用しました。
その他は対応言語が確認できたアプリだけ公式ストアの現地語文言を再利用しています。
Google Play の現地語説明は自動翻訳が含まれる場合があるため、母語話者の校正済みとは扱いません。
新しいUI文言のネイティブ校正も未実施です。
未対応の紹介文は英語へ戻し、画面に翻訳未提供の注記を表示します。

`screenshots` は言語をキーに `{paths: [...], language: "ja", source: "公式URL"}` を持つマップです。
`en` は必須。言語完全一致 → 同一基底言語 → 英語の順で選び、異なる言語に戻った場合は注記を表示します。
2026-11-17 に全6アプリの Google Play 掲載画像（各8枚）を18言語の `hl` で取り直しました。英語と同じ画像の言語、ストアの既定（日本語）がそのまま出ている言語は保存せず、ページ側の英語 fallback に任せます。
言語別の画像があるのは、日本語（全アプリ）、DartLog の de/es/fr/it/nl/pl/pt(pt-BR共通)、野球打率ノートの es/ko、Starting XI の pt(pt-BR共通) です。
画像は公式ストアの原本を幅640pxの WebP（品質80）にしただけで、文字の加工はしません。各組の `size` が実寸です（野球打率ノート・ボウリングノートは 640×1280、ほかは 640×1138）。
`locale-sources.json` / `ios-locale-sources.json` / `image-locales.json` が照合・画像出典記録です。
詳しい紹介文/画像の fallback 表は作業ディレクトリの `evidence/localization-coverage.md` にあります。
アラビア語UIはRTLに切替し、画像の向きは維持します。

### 固定 URL とクエリ仕様

本番想定 URL: `https://www.so-kuma.com/apps/`。

例: `/apps/?from=batting-log&lang=ja&platform=android`

- `from`: 紹介元のアプリを上部の「いま使っているアプリ」に表示し、その下に残りのアプリを重複なく紹介。固定IDは `dartlog` / `batting-log` / `baseball-order` / `starting-xi` / `motiontag`。
  Android package ID と `batting_log_app` / `baseball_order_maker` / `soccer_lineup_board` / `motion_tag` などの別名も認識。
  未知・空・不正値は紹介元欄を表示せず、通常の全一覧。複数値は先頭を使用。画面にクエリ文字列を描画しない。
- `lang`: 指定した対応言語 → ブラウザの優先言語 → 英語の順。
  `ja-JP` / `en-US` / `es-419` / `ko-KR` / `zh-Hant-TW` などの地域指定も認識。
  `zh-Hans` / `zh-CN` / generic `zh` は簡体字、`zh-Hant` / `zh-TW` / `zh-HK` は繁体字。
  手動切替はURLの `lang` を更新し、`from` / `platform` を保持。戻る/進むでも表示が追従。
- `platform`: `ios` / `android` を優先。未知値は端末推定（iPadのデスクトップUAも対応）、推定不可なら固定順。
  対応ストアを先頭・強調表示するだけで、他OSのリンクは消さない。
- 紹介元ありの「すべてのアプリを見る」は `from` のみを解除し、通常の全一覧へ戻る。

モバイルアプリ側は将来この固定URLを開くだけで済みます。本作業ではアプリ本体を変更していません。

### 検証範囲

`npm test`: 言語/地域 fallback、全アプリと別名の紹介元判定、異常クエリ、OS優先と両ストア維持、HTTPS/ホスト制限。
`npm run build`: 重複ID、画像存在、英語必須・提供済み翻訳の完全性、ストアURLを検証。
Mac Chrome の実画面で 320 / 390 / 768 / 1440px × 18言語・地域選択、長文、紹介元別の表示、手動切替と戻る/進む、
画像読み込み、キーボード、reduced motion を確認。スクリーンショットと結果は作業ディレクトリの `evidence/` に保存。
iPhone 16e シミュレータ（iOS 26.3.1）の Safari で日本語・英語・アラビア語のURL指定表示と紹介元・その他4アプリ表示を確認。
英語・アラビア語で欠字になった紹介リンクの矢印はSVGへ置換し、Safariの実表示とChromeの3言語×4幅で再確認済みです。
Android実機 SO-53C（Android 14）のChromeで日本語表示、英語への手動切替、戻るで日本語と紹介元の復帰を確認。
端末が落ち着いたことを読み取り観測した後、縦スクロール・ギャラリー横スワイプ、打率ノートのGoogle Play掲載への遷移とChromeへの復帰、
Starting XI/打率ノートの紹介元表示、アラビア語の手動選択とRTL配置も確認。購入・インストールは行っていません。
既存Chromeの自動翻訳が一部文言を再翻訳するため、実機での操作・配置確認と、ページ本来の翻訳文の検証は区別しています。端末の翻訳設定は変更していません。
AndroidエミュレータはChrome初回規約画面で停止し、同意・ログイン・設定変更は行っていません。
iOS実機、iOSの手動操作・横向き、VoiceOver/TalkBack、各地域での購入/インストールは未検証です。
端末別の詳細結果・未確認項目は親ディレクトリの `evidence/arrow-fix-real-device.md` と `evidence/simulator-attempt.md` を参照してください。
公開リポジトリ内の検証要約は [docs/apps-validation.md](docs/apps-validation.md) にあります。

ブラウザテストは `tests/browser-check.cjs` に保存しています。Playwright と Chromium が別途必要です。
プレビュー起動中に、作業ディレクトリ（`evidence/` のある親ディレクトリ）から
`node site/tests/browser-check.cjs` を実行。外部インストール済みの場合は `PLAYWRIGHT_MODULE` と
`CHROMIUM_PATH` でそれぞれモジュールパスとブラウザ実行ファイルを指定できます。
このテストはローカル5190ページだけを操作し、ストアへのアップロードやCIを起動しません。

ターミナルや作業セッションの終了後もプレビューを継続する場合は、ビルド後に
`python3 scripts/start-preview.py` を実行します。127.0.0.1:5190 のみにバインドし、
プロセスを独立して起動します。使用中のポートは上書きしません。
ログは `.preview.log`、PID は `.preview.pid`（両方 Git 管理対象外）。
停止する場合は `.preview.pid` に記載された自分のプレビュープロセスを終了してください。

長文の検証用ページは `python3 tests/create-long-fixture.py` で `dist/long-test/` に作成できます。
実ページの紹介データを20回反復した独立fixtureで、通常の `apps/catalog.json` は変更しません。
18選択の詳細検証とHTTP結果は親ディレクトリの `evidence/localization-coverage.md` と
`evidence/localized-http-results.json` に記録しています。以前の5言語版スクリーンショットは更新前の記録です。

### 紹介元に合わせた表示

`from` と `lang` は独立した指定です。紹介元を言語の推定には使いません。
有効な `from` があれば、上部にそのアプリの名前・アイコン・紹介・言語に合った画像を表示します。
利用中のアプリとして自然につながる配置にし、そのカードにはストアボタンを出しません。
下の「ほかのアプリも、どうぞ。」には残り4アプリだけを並べ、ストア導線を維持します。
紹介元/他アプリの見出しは18のUI言語・地域選択にすべて追加済みです。

サッカーから日本語・iOS:
`http://127.0.0.1:5190/apps/?from=starting-xi&lang=ja&platform=ios`

サッカーからスペイン語・Android:
`http://127.0.0.1:5190/apps/?from=soccer_lineup_board&lang=es-419&platform=android`

5紹介元 × 18言語 × 320/390/768/1440px の360ケースをMac Chromeで確認しました。
紹介元なし/不正値、別名、言語切替のquery保持、戻る/進む、全一覧への復帰も確認済みです。
詳細は親ディレクトリの `evidence/source-flow-verification.md`。
