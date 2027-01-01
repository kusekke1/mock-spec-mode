# mock-spec-mode

モックに「仕様書モード」を追加する Claude Code のスキルです。

仕様書モードをオンにすると、画面の項目に番号が表示され、画面下部に項目ごとの仕様（表示するデータ、型、書式、必須かどうかなど）が表で表示されます。  
仕様は画面ごとに Markdown で書くので、モックのコードを変更せずに仕様を更新できます。  
モックをリリースのバージョン（v1.0、v1.1 など）ごとに作る場合は、前のバージョンから変わった項目だけを書けばよいので、画面仕様書をバージョンの差分で管理できます。

## 仕様書モードの動作

- 画面の項目に、上から順に番号が表示されます
- 画面下部に、番号と項目の仕様の対応表が表示されます
- Markdown を書き換えると、開発サーバーの起動時とビルド時に画面に反映されます
- Markdown に定義がない項目は赤で表示されるので、仕様の書き漏れに気づけます
- 備考に「v1.1 追加」のように書いた行は、対応表で強調表示されます
- 仕様書モードをオフにすると、通常のモックの表示に戻ります
- URL に `?spec=1` を付けるか、画面の隅のボタンで切り替えます

## 前提

- Claude Code
- ブラウザで動くモック

フレームワークは問いません。  
仕様書モードの実装（コンポーネントと、Markdown からデータを生成するスクリプト）がプロジェクトにない場合は、Claude がプロジェクトの構成を調べ、要件に沿って実装します。  
同梱の実装例は React と Tailwind CSS のものです。  
作者が React と Tailwind CSS を採用したプロジェクトで使っているためで、同じ構成ならほぼそのまま使えます。

## インストール

```sh
git clone https://github.com/kusekke1/mock-spec-mode.git
mkdir -p ~/.claude/skills
cp -R mock-spec-mode/skills/spec-init ~/.claude/skills/
```

## 使い方

1. モックのプロジェクトで Claude Code を起動し、`/spec-init <画面のパス>` を実行します（例: `/spec-init /orders/ORD-1234`）。
2. 仕様書モードの実装がまだなければ、Claude が追加するファイルと組み込む場所を提示します。  
   承認すると実装され、受け入れ確認の結果が報告されます。
3. Claude が提案する画面キーと項目キーを承認します。  
   画面キーは画面を表す名前で、仕様の Markdown のファイル名になります（例: 注文詳細の画面なら `orders-detail`）。  
   項目キーは、画面の項目と仕様の表の行を結びつける名前です（例: 「注文番号」の項目なら `order_id`）。
4. 仕様のひな型 `spec/<画面キー>.md` が生成されるので、仕様を記入します。  
   ひな型には、項目キーと項目名だけが記入されています。
5. 開発サーバーで画面を開き、URL に `?spec=1` を付けて確認します。

`/spec-init /orders/ORD-1234` で生成されるひな型の例です（冒頭のコメントは省略しています）。

```markdown
# 注文詳細

- screen: orders-detail
- path: /orders/[id]

| key | labelJa | labelEn | source | type | contexts | format | required | note |
|-----|---------|---------|--------|------|----------|--------|----------|------|
| order_id | 注文番号 | | | | Detail | | | |
| ordered_at | 注文日時 | | | | Detail | | | |
```

### 前のバージョンから引き継ぐ

モックをバージョンごとのブランチ（例: `mock/orders-v1.0` と `mock/orders-v1.1`）で作っている場合は、前のバージョンの仕様を引き継げます。  
新しいバージョンのブランチで、`/spec-init /orders/ORD-1234 --from-version v1.0` のように実行します。  
前のバージョンから追加、変更、削除された項目だけがひな型の対象になり、変更のない行はそのまま引き継がれます。  
項目は項目キーで照合するので、項目名を変えても、記入済みの仕様は引き継がれます。

## 仕様の書き方

表の見出しには `key` の列が必要です。  
ほかの列は、次の名前で書くと画面下部の対応表に表示されます。

| 列 | 内容 |
|---|---|
| `key` | 画面の `<Spec id>` と対応する項目キー |
| `labelJa` / `labelEn` | 項目名（日本語、英語） |
| `source` | データの出どころ |
| `type` | 型 |
| `contexts` | 表示する場面（`/` 区切りで複数書けます） |
| `format` / `formatEn` | 書式や選択肢（日本語、英語） |
| `required` | 必須の場合は ◯ |
| `note` / `noteEn` | 備考（日本語、英語）。<br>「v1.1 追加」のように書くと強調表示されます |

表の中で `|` を文字として使う場合は、`\|` と書きます（例: `有効 \| 無効`）。

例:

```markdown
# 注文詳細

- screen: orders-detail
- path: /orders/[id]

| key | labelJa | labelEn | source | type | contexts | format | required | note |
|-----|---------|---------|--------|------|----------|--------|----------|------|
| order_id | 注文番号 | Order ID | 注文データの番号 | 文字列 | Detail | ORD-0000 | ◯ | |
| ordered_at | 注文日時 | Ordered at | 注文データの作成日時 | 日時 | Detail | YYYY/MM/DD HH:mm | ◯ | v1.1 追加 |
```

## リポジトリの構成

- `skills/spec-init/SKILL.md`: スキル本体
- `skills/spec-init/references/spec-mode-requirements.md`: 仕様書モードの要件（仕様の Markdown の書式、画面の動作、受け入れ確認）
- `skills/spec-init/assets/templates/react-tailwind/`: React と Tailwind CSS の実装例（コンポーネントと、Markdown からデータを生成するスクリプト）

## ライセンス

MIT
