# ✈ Flight Radar Theme for VS Code

フライトレーダー Web アプリ（`../public`）の UI 配色 — ダークネイビー × スカイ/シアン — をそのまま VS Code に持ち込んだダークテーマです。

![preview](preview/flight-radar.png)

## バリエーション

| テーマ名 | 説明 |
| --- | --- |
| **Flight Radar** | アプリと同じ配色（背景 `#0b1220`） |
| **Flight Radar Midnight** | 背景をさらに暗くした夜間向け（背景 `#060b16`） |

## 配色

| 役割 | 色 | 由来 |
| --- | --- | --- |
| ウィンドウ外周（タイトル/アクティビティ/ステータスバー） | `#0c2042` | 独自（他と区別するため青み強め） |
| 背景 | `#0b1220` | `--bg` |
| パネル / サイドバー | `#121b2e` | `--panel` |
| ボーダー | `#23324f` | `--border` |
| アクセント | `#38bdf8` | `--accent` |
| 関数 | `#22d3ee` | `--accent-2` |
| 文字列 | `#86efac` | — |
| 数値 | `#fbbf24` | レーダーの輝点をイメージ |
| キーワード | `#c4a7ff` | — |

## 開発

```bash
cd vscode-theme
code .            # このフォルダを VS Code で開く
# F5 → Extension Development Host が起動
# Ctrl+K Ctrl+T で「Flight Radar」を選択
```

テーマ JSON は `scripts/build.js` のパレットから生成しています。色を変えるときは `themes/*.json` を直接編集せず、

```bash
npm run build     # themes/*.json を再生成
```

を実行してください（Extension Development Host 側はテーマ JSON の保存で即時反映されます）。

## パッケージング / インストール

```bash
npm run package                                   # flight-radar-theme-0.1.0.vsix を生成
code --install-extension flight-radar-theme-0.1.0.vsix
```

Marketplace に公開する場合は `package.json` の `publisher` を自分の Publisher ID に合わせ、`npx @vscode/vsce publish` を使います。
