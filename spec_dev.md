# 開発者向け仕様書

本仕様書は，開発した機能を改良する方などを対象にした仕様書である．怪異発した3つのシステムについて，内部的な動作は同様であるため一つの仕様書にまとめる．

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

[*] --> 一覧表示:/report/track

一覧表示-->詳細表示:/report/me/:number
一覧表示-->新規登録:/report/me/create
新規登録-->新規登録処理:/report post /me
詳細表示-->編集:/report/me/edit/:number
編集-->更新処理:/report/me/update/:number
更新処理-->一覧表示:/report/track
詳細表示-->削除:/report/me/delete/:number
```

## 仕様

本節で

### 一覧表示

一覧表示システムは，app5.js内に