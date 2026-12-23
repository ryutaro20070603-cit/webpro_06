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

本節では，ページ遷移図における各システムを説明する．以下では，app5.js内に書き込んだデータをcomicと呼ぶ．comicにはcomicから必要な要素のデータを読み取ることで，各処理を行なっていく

### 一覧表示

一覧表示は，comicをres.renderで読み込んでtrack.ejsに'data'という名前で送る．
送ったら，track.ejsで一覧表示の命令を行う．track.ejsでは，for文を用いてcomicの要素の一覧表示を行う．

### 詳細表示

詳細表示は，comic_detail.ejsにdetailで定義したデータを送る．
detailは，comicからURLのパスにあるnumber番目の要素を取り出して格納している．

### 新規登録・登録処理

新規登録は，一覧表示画面において追加ボタンを表示しており，publicフォルダ内のcomic_new.htmlにリダイレクトする．
/public/comic_new.htmlは新規登録する情報の入力画面である．必要情報を打ち込み登録ボタンを押すとsubmit type でインプットされる．インプットされると登録処理が行われる．登録処理は，postメソッドで

新規登録したら，自動でcomicの末尾に新たなp部ジェクトが追加される．新規登録時の内容の書き込みに制限はなく任意の文字列を書き込むことができる．
そのため，idに数字ではなく日本語文字列を書き込むなどが可能になってしまっている点に注意が必要である．
また，実用時は，追加直後にブラウザを更新すると登録情報が二重で登録される．

