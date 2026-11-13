# report_trackのページ遷移図



### 概要
近辺の陸上競技場を一覧表示する．クリックすると，その競技場の詳細情報が見られる．

#### /trackのページ遷移図
```mermaid
stateDiagram-v2
[*] --> /track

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
[*] --> /spokon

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
[*] --> /xeno


/xeno-->/xeno/0:xenoblade
/xeno-->/xeno/1:xenobladeX
/xeno-->/xeno/2:xenoblade2
/xeno-->/xeno/3:xenoblade3
/xeno-->/xeno/4:xenoblade genesis*


```


#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | 0
total | hidden | 対戦数 | 0

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | これまでの勝利数
total | hidden | 対戦数 | これまでの対戦数

