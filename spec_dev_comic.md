# 開発者向け仕様書

本仕様書は，開発した激アツ漫画紹介機能を改良する方などを対象にした仕様書である．

## ページ遷移図

```mermaid
stateDiagram-v2
[*]-->三項目表示:/report
三項目表示 --> 陸上競技場:/report/track
三項目表示 --> 漫画:/report/comic
三項目表示 --> ゼノブレイド:/report/xeno
```

ここまでは開発した3システムで共通の遷移である．

### システム内部のページ遷移図

ここでは，漫画紹介システムのページ遷移を示す

```mermaid
stateDiagram-v2

[*] --> 一覧表示:/report/comic

一覧表示-->詳細表示:/report/comic/:number
一覧表示-->新規登録:/report/comic/create
新規登録-->新規登録処理:/report post /comic
詳細表示-->編集:/report/comic/edit/:number
編集-->更新処理:/report/comic/update/:number
更新処理-->一覧表示:/report/comic
詳細表示-->削除:/report/comic/delete/:number
```

## 仕様

本節で

### 一覧表示

一覧表示システムは，app5.js内に格納した配列(track)をres.renderで読み込んでtrack.ejsに'data'という名前で送る．送ったら，track.ejsで一覧表示の命令を行う．.ejsでは，for文を用いて一覧表示を行う．