# 開発者向け仕様書

本仕様書は，開発者および開発した陸上競技場一覧表示システムを改良する方などを対象にした仕様書である．

## ページ遷移図

```mermaid
stateDiagram-v2
TOPページ-->三項目表示:/report
三項目表示 --> 陸上競技場一覧表示システム:/report/track
三項目表示 --> 漫画紹介一覧表示システム:/report/comic
三項目表示 --> ゲーム紹介一覧表示システム:/report/xeno
```

開発したシステムは，TOPページから3つのシステムへ遷移することができる一覧表示システムである．TOPページまでは開発した3つのシステムで共通の表示画面である．

### システム内部のページ遷移図

ここでは，陸上競技場一覧表示システムのページ遷移を示す．

```mermaid
stateDiagram-v2

[*] --> 一覧表示:/report/track

一覧表示-->詳細表示:/report/track/:number
一覧表示-->新規登録:/report/track/create
新規登録-->新規登録処理
新規登録処理-->一覧表示:/report/track
詳細表示-->編集:/report/track/edit/:number
編集-->更新処理:/report/track/update/:number
更新処理-->一覧表示:/report/track
詳細表示-->削除:/report/track/delete/:number
削除-->一覧表示:/report/track
```

## システムの説明

開発したシステムは近隣の陸上競技場を一覧表示できるシステムである．一覧表示画面ではID・所在地・競技場名を表示し，各タイトルをクリックすることで詳細表示のページへ遷移することができる．
一覧表示ページで新たな項目の追加，詳細表示画面で対象項目の編集・削除することができる．

### データ構造

データ構造は配列を用いており，パラメータ名と表示する項目名はID:id，所在地:location，競技場名:name，アクセス:access，利用可能時間:time，料金:fee，備考:noteで対応している．配列データの例を以下に示す．

```
let track=[
{id: ,location: ,name: ,access: ,time: ,fee: ,note },
];
```

## HTTPメソッド

リクエストメソッド | 用途
GET | リソースデータの取得．
POST | リソースを送信する．更新処理などでパラメータが途切れないよう用いる．

リソース名 | 機能
/report | TOPページ
/report/track | 一覧表示
/report/track/:number | 詳細表示
/report/track/create | 新規登録画面へ移行
/public/track_new.html | 新規登録画面と登録処理
/report/track/delete/:number | 削除
/report/track/edit/:number | 編集
/report/track/update/:number | 編集内容の更新処理

## TOPページ

TOPページは，3つのシステムを表示しており，これらをクリックすることでそれぞれのシステムに飛ぶことができる．それぞれreport.ejsでリンク表示の設定をしている．

## 仕様

本節では，ページ遷移図における各システムを説明する．以下では，app5.js内に書き込んだ配列データをtrackと呼ぶ．開発したシステムはtrackから必要な要素のデータを読み取ることで，各処理を行なっていく．


### 一覧表示 /report/track

一覧表示は，trackをres.renderで読み込んでtrack.ejsに'data'という名前で送る．
送ったら，track.ejsで一覧表示の命令を行う．track.ejsでは，for文を用いてtrackの要素の一覧表示を行う．

### 詳細表示 /report/track/:number

詳細表示は，漫画タイトルをクリックすることで表示できる．track.ejsのfor文によって各タイトルのリンクが一覧表示されており，クリックすることによって配列番号とそれに対応した詳細データがtrack_detail.ejsに送られる．

### 新規登録・登録処理 /report/track/create   /public/track_new.html

新規登録は，一覧表示画面において追加ボタンを表示しており，publicフォルダ内のtrack_new.htmlにリダイレクトする．
/public/track_new.htmlは新規登録する情報の入力画面である．必要情報を打ち込み登録ボタンを押すとsubmit type でインプットされる．インプットされると登録処理が行われる．
登録処理は，postメソッドで各項目を変数に取り出していき，trackの最後尾に追加(push)している．console.logにより，追加後のtrackをサーバ側のターミナルで確認できる．最後に，新しい配列をtrack.ejsに渡して一覧表示している．

新規登録したら，自動でtrackの末尾に新たなオブジェクトが追加される．新たな要素を追加したら，一覧表示画面に再度アクセスすることで，最新の書き込みを追加したデータが一覧表示される．
また，新規登録時の内容の書き込みに制限はなく任意の文字列を書き込むことができる．

### 削除 /report/track/delete/:number
削除は詳細表示画面から行う．削除リンクを表示しており，これをクリックすることで詳細表示中のデータを削除し一覧表示へ戻る．spliceによって，trackからその配列番号の要素を削除する．


### 編集・更新処理 /report/track/edit/:number   /report/track/update/:number
編集は詳細表示画面から行う．編集リンクを表示しており，これをクリックすることで
/track/edit/<%= number %>に飛ぶ．numberはreq.paramsにより受け取った配列内の番号である．

URLにアクセスすると，track_edit.ejsに編集する項目のIDと要素内のデータを送る．送ると，その要素をtext形式で書き換えることができ"登録"ボタンを押すことでsubmit形式でインプットされる．

更新処理は，postメソッドで，
comic[req.params.number].~~で編集対象の特定のデータを指定して，各項目のデータを
req.body.~~で更新された新しいデータで上書きする．


## 改善可能性

### データの利便性

本システムでは配列データを用いてデータを管理している．この仕様では変更データの永続性がない上に複数人でデータを共有することができないため，データベースを使用することで改善の余地がある．