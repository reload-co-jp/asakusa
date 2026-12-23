---
name: fetch-new-contents
description: 取得元サイトから新着記事を取得し、翻訳・画像保存・検証のうえ main にコミットして push する。「新規記事取得」「記事取得」「新着記事を取って」などと頼まれたときに使う。
argument-hint: "[--source=<id>] [--dry-run]"
allowed-tools:
  - Bash(git checkout:*)
  - Bash(git pull:*)
  - Bash(git status:*)
  - Bash(git clean -fdq public/images/contents)
  - Bash(git add data public/images/contents)
  - Bash(git commit:*)
  - Bash(git push origin main)
  - Bash(git log:*)
  - Bash(pnpm install --frozen-lockfile)
  - Bash(pnpm fetch-contents:*)
  - Bash(pnpm -s test)
  - Bash(node scripts/translate-contents.mjs:*)
  - Bash(node -e:*)
  - Bash(grep:*)
  - Bash(tail:*)
---

# 新規記事取得

`data/sources.json` の取得元を巡回して新着記事を `data/contents.json` に追加し、英語・中国語訳と画像を揃えて main に push するまでの手順。

## 前提

- 作業ブランチは `main`。取得結果は main に直接コミット・push する。
- 記事抽出・重複照合・翻訳は `claude` CLI（headless）を呼び出す。CLI が使えないと全工程が失敗する。
- 取得には時間がかかる（数十分）ため、バックグラウンドで実行してログを監視する。

## 手順

### 1. main を最新化

```bash
git checkout main && git pull origin main
```

作業ツリーに未コミットの変更がある場合は、先にユーザーへ確認する。

### 2. 依存関係

`node_modules` が無い場合のみインストールする。

```bash
[ -d node_modules ] || pnpm install --frozen-lockfile
```

### 3. 取得の実行（バックグラウンド）

ログはスクラッチパッドに保存する。

```bash
pnpm fetch-contents $ARGUMENTS > <scratchpad>/fetch.log 2>&1
```

`/fetch-new-contents --source=<id>` のように引数を付けて呼ばれた場合、`$ARGUMENTS` にその引数が入る。`--dry-run` のときは手順 5 以降（検証・コミット・push）を行わず、ログの結果だけ報告する。

- Bash の `run_in_background` で実行し、完了通知を待つ。`sleep` によるポーリングはしない。
- 取得 → 抽出 → 重複照合（`[dedupe]`）→ `data/contents.json` 書き込み → 翻訳（`translate-contents.mjs`）まで自動で続く。
- 特定ソースだけ試すときは `--source=<id>`、ファイルを書き換えずに確認するときは `--dry-run`。

### 4. ログの確認

```bash
grep -E "\[(ERROR|SKIP)\]|サマリー|source取得成功|抽出候補|翻訳:" <scratchpad>/fetch.log
```

見るべき点:

- `source取得成功: N / 失敗: M` と `抽出候補 / 重複統合 / 新規追加` の件数。
- `[SKIP] 取得失敗` / `[SKIP] 抽出失敗` / `[ERROR]` の有無。
- 翻訳サマリー `翻訳:X 失敗:Y`。

#### claude CLI がまとめて失敗した場合

途中から `[ERROR]` や抽出失敗が連続し、翻訳がほぼ全件失敗しているときは CLI 側の一時障害の可能性が高い。部分的な結果をコミットせず、いったん戻してからやり直す。

```bash
git checkout -- data && git clean -fdq public/images/contents
```

CLI が応答することを確認してから手順 3 を再実行する。

#### 翻訳だけ失敗した場合

記事の取得は成功し、翻訳の一部だけ失敗したときは翻訳のみ再実行する。翻訳済みの記事はスキップされる。

```bash
node scripts/translate-contents.mjs
```

翻訳対象は最近の記事（公開30日以内、または開催中・開催予定）のみ。古い記事が未翻訳でも異常ではない。

### 5. 検証

```bash
node -e 'for (const f of ["data/contents.json","data/translations/en.json","data/translations/zh.json"]) JSON.parse(require("fs").readFileSync(f,"utf8")); console.log("JSON OK")'
pnpm -s test
```

どちらかが失敗したらコミットせず原因を調べる。

### 6. コミットと push

```bash
git add data public/images/contents
git commit -m "Add content"
git push origin main
```

- コミットメッセージは `Add content`。末尾にセッションの指示に従った帰属行を付ける。
- `data` と `public/images/contents` 以外の変更（スクリプト修正など）は混ぜない。
- push が拒否されたら `git pull --rebase origin main` してから再 push する（force push はしない）。

### 7. 報告

ユーザーには次をまとめて伝える。

- 取得成功 / 失敗ソース数
- 抽出候補・重複統合・新規追加の件数
- ソース別の新規件数（多いもの）
- 翻訳の成功・失敗件数、未翻訳の残り
- 追加画像数
- テスト結果とコミットハッシュ
- `[SKIP]` / `[ERROR]` が出たソースと、その原因の見立て

## 補足

- 取得元の追加・停止は `data/sources.json` で行う。既存記事が出典として参照しているソースは削除せず `"disabled": true` にする。
- JSON を返すソースは `feed_url`（`{year}` は今年に置換）で取得先を指定できる。
- 既知の事象: `asakusa-kyugeki` の公演一覧ページは 0 件になることがある。
