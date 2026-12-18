# 開発者向け仕様書

本仕様書は，開発したゼノブレイド紹介機能を改良する方などを対象にした開発者向け仕様書である．

## ページ遷移図

```mermaid
stateDiagram-v2
[*]-->三項目表示:/report
三項目表示 --> 陸上競技場:/report/track
三項目表示 --> 漫画:/report/comic
三項目表示 --> ゼノブレイド:/report/xeno
```
### システム内部のページ遷移図

ここでは，各システムのパラメータを/meで示す

```mermaid
stateDiagram-v2

[*] --> 一覧表示:/report/xeno

一覧表示-->詳細表示:/report/xeno/:number
一覧表示-->新規登録:/report/xeno/create
新規登録-->新規登録処理:/report post /xeno
詳細表示-->編集:/report/xeno/edit/:number
編集-->更新処理:/report/xeno/update/:number
更新処理-->一覧表示:/report/xeno
詳細表示-->削除:/report/xeno/delete/:number
```

## 仕様

本節で

### 一覧表示

一覧表示システムは，app5.js内に