# report_trackのページ遷移図



### 概要
1,津田沼・習志野近辺の陸上競技場を一覧表示する．クリックすると，料金などの詳細情報が見られる．

2,スポーツ漫画を紹介する．クリックすると作者などの詳細情報が見られる．

3,xenobladeシリーズのまとめ．クリックすると各タイトルの詳細情報が見られる．

### 全体のページ遷移図

```mermaid
stateDiagram-v2
三項目表示 --> 陸上競技場
三項目表示 --> 漫画
三項目表示 --> ゲーム


```


#### /trackのページ遷移図
```mermaid
stateDiagram-v2

[*] --> 一覧表示:/me/track

一覧表示-->詳細表示:/me/track/:number
一覧表示-->新規登録:/me/track/create
新規登録-->新規登録処理:/me post /track
詳細表示-->編集:/me/track/edit/:number
編集-->更新処理:/me/track/update/:number
更新処理-->編集
詳細表示-->削除:/me/track/delete/:number

```

```mermaid
stateDiagram-v2

/track --> /track/0:船橋競技場
/track --> /track/1:鎌ヶ谷競技場
/track --> /track/2:夢の島
/track --> /track/3:江戸陸
/track --> /track/4:総合スポーツセンター
/track --> /track/5:八千代
/track --> /track/6:国府台
/track/0-->トップへ戻る
/track/1-->トップへ戻る
/track/2-->トップへ戻る
/track/3-->トップへ戻る
/track/4-->トップへ戻る
/track/5-->トップへ戻る
/track/6-->トップへ戻る

```

#### /spokonのページ遷移図
```mermaid
stateDiagram-v2
[*] --> 一覧表示:/spokon

一覧表示-->詳細表示:/me/spokon/:number
一覧表示-->新規登録:/me/spokon/create
新規登録-->新規登録処理:/me/post /spokon
詳細表示-->編集:/me/spokon/edit/:number
編集-->更新処理:/me/spokon/update/:number
更新処理-->編集
詳細表示-->削除:/me/spokon/delete/:number

```

```mermaid
stateDiagram-v2



/spokon --> /spokon/0:メジャー
/spokon --> /spokon/1:弱虫ペダル
/spokon --> /spokon/2:ダイヤのA
/spokon --> /spokon/3:スラムダンク
/spokon --> /spokon/4:黒子のバスケ
/spokon --> /spokon/5:ベイビーステップ
/spokon --> /spokon/6:イナズマイレブン
/spokon --> /spokon/7:ブルーロック
/spokon/0-->トップへ戻る
/spokon/1-->トップへ戻る
/spokon/2-->トップへ戻る
/spokon/3-->トップへ戻る
/spokon/4-->トップへ戻る
/spokon/5-->トップへ戻る
/spokon/6-->トップへ戻る
/spokon/7-->トップへ戻る

```

#### /xenoのページ遷移図
```mermaid
stateDiagram-v2
[*] --> 一覧表示:/xeno

一覧表示-->詳細表示:/me/xeno/:number
一覧表示-->新規登録:/me/xeno/create
新規登録-->新規登録処理:/me/post /xeno
詳細表示-->編集:/me/xeno/edit/:number
編集-->更新処理:/me/xeno/update/:number
更新処理-->編集
詳細表示-->削除:/me/xeno/delete/:number

```

```mermaid
stateDiagram-v2


/xeno-->/xeno/0:xenoblade
/xeno-->/xeno/1:xenobladeX
/xeno-->/xeno/2:xenoblade2
/xeno-->/xeno/3:xenoblade3
/xeno-->/xeno/4:xenoblade genesis*

/xeno/0-->トップに戻る
/xeno/1-->トップに戻る
/xeno/2-->トップに戻る
/xeno/3-->トップに戻る
/xeno/4-->トップに戻る

```


