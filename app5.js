"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({extended:true}));

let station=[
  {id:1,code:"JE01",name:"東京駅"},
  {id:2,code:"JE07",name:"舞浜駅"},
  {id:3,code:"JE12",name:"新習志野駅"},
  {id:4,code:"JE13",name:"幕張豊砂駅"},
  {id:5,code:"JE14",name:"海浜幕張駅"},
  {id:6,code:"JE05",name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];



let comic = [
  {
    id:1, genre:"スポーツ", name:"メジャー",outhor:"満田拓也",first:"1994/7/20",volume:"78(完)",
    summary:"プロ野球選手本田茂治の息子，茂野吾郎の野球人生を描いた漫画．小学生時代からメジャーリーグでの活躍までが，吾郎の成長と共に描かれている．"
  },
  {
    id:2, genre:"スポーツ", name:"弱虫ペダル",outhor:"渡邉航",first:"2008/2/21",volume:"103(連載中)",
    summary:"総北高校の自転車部がインターハイでの優勝を目指す物語．頭脳戦が豊富で，かつ全てのキャラクターがとにかく全力を尽くして走るのが魅力．シャウトの癖が強い．"
  },
  {
    id:3, genre:"ドラマ", name:"宇宙兄弟",outhor:"小山宙哉",first:"2007/12/6",volume:"46(完)",
    summary:"南波六太を主人公として，宇宙飛行士の活躍を描いた物語．心に響く発言が多く，自分の視野を広げてくれる漫画．"
  },
  {
    id:4, genre:"スポーツ", name:"ウマ娘シンデレラグレイ",outhor:"久住太陽",first:"2020/6/11",volume:"24(完)",
    summary:"実際に存在する競走馬オグリキャップのレース生涯を擬人化した女性を通して描いた漫画．レース中は頭脳戦と熱い実力勝負が続き，シリアスとギャグの緩急が良い．"
  },
  {
    id:5, genre:"スポーツ", name:"ひゃくえむ",outhor:"魚豊",first:"2018/11/6",volume:"5(完)",
    summary:"天才トガシの陸上競技人生を描いた漫画．競技者の思想が突き詰められていて，読んでいると走る衝動が抑えられなくなる漫画．"
  },
  {
    id:6, genre:"サスペンス", name:"囚人リク",outhor:"瀬口忍",first:"2011/2/10",volume:"38(完)",
    summary:"東京に隕石が落ちて格差社会が出来上がった日本で，そんな日本を作った独裁者に立ち向かう漫画．話が進むごとにキャラクターがどんどん格好良く見えてくるのが魅力．"
  },
];

let track = [
  {id:1,location:"船橋市",name:"船橋陸上競技場",access:"京成バス千葉ウエストで「市立体育館・市民プール入口」下車徒歩５分",time:"夏季9:00~19:00冬季9:00~17:00",fee:"2時間280円",note:"なし"},
  {id:2,location:"鎌ヶ谷市",name:"鎌ヶ谷福太郎スタジアム",access:"新鎌ヶ谷駅から徒歩25分",time:"夏季5:00~19:00冬季7:00~17:00",fee:"200円",note:"なし"},
  {id:3,location:"江東区",name:"夢の島陸上競技場",access:"新木場駅から徒歩5分",time:"夏季9:00~21:00冬季9:00~17:00",fee:"450円",note:"なし"},
  {id:4,location:"江戸川区",name:"スピアーズ江戸陸フィールド",access:"西葛西駅から徒歩15分",time:"9:00~21:00",fee:"9:00~17:00は230円，以降340円",note:"なし"},
  {id:5,location:"稲毛区",name:"稲毛千葉県総合スポーツセンター第二陸上競技場",access:"スポーツセンター駅から徒歩5分",time:"9:00~17:00",fee:"1時間70円",note:"第一陸上競技場は一般利用不可"},
  {id:6,location:"八千代市",name:"八千代総合グラウンド",access:"村上駅徒歩15分",time:"9:00~21:00",fee:"平日140円，休日160円",note:"なし"},
  {id:7,location:"市川市",name:"国府台陸上競技場",access:"京成バスで「和洋女子大前」下車徒歩２分",time:"9:00~21:00",fee:"市民350円，市民以外950円",note:"なし"},//コピー元はchatGPTにある
];

let xeno =[
  {id:1,date:"2010/6/10",name:" Xenoblade",
    pro:"巨神と機神．かつて互いの存亡をかけて戦った二柱の神．壮絶な戦いの果てに神は骸となり，，やがて生命の栄える大地となった",
    outline:"世界は巨神の大地「巨神界」と機神の大地「機神界」に別れ戦争を続けていた．巨神の骸の上で暮らす主人公シュルク．彼は機神界の敵，機神兵に襲撃される故郷を守るためにモナドを手にとり機神兵に立ち向かう．",
    time:"60時間",
    charm:"ゼノブレイドシリーズの特徴を体現したかのような初代であり，王道の冒険とストーリーが楽しめる．シリーズを通して特有の独特な世界観で，マップ探索を楽しみたい人にもおすすめ．2,3のストーリーと繋がっている部分があるため，プレイすることで次回作がより楽しめるためぜひ最初にやってほしい．推定プレイ時間は他作品と比べてやや短い．"},
  {id:2,date:"2015/4/29",name:"XenobladeX",
    pro:"2056年，地球は異星文明同士の戦争に巻き込まれ焦土と化した．人々は恒星間移民船に乗り，地球を脱出．交戦を免れ宇宙へ脱出できたのは，主人公の乗る脱出戦「白鯨」を含めたごくわずかであった．白鯨は異星文明の追撃を受け大破するも，未知の惑星「ミラ」に不時着した．人類はミラを第二の故郷とするために，白鯨の残骸を集め，ミラの開拓を進める．",
    outline:"主人公は，この惑星で人類の生存と新たな生活基盤の確立を目指す組織「BLADE」の一員として活動することになる．惑星の開拓・異星人との交流など，未知の惑星で多様な価値観と共に生活していくことになる．",
    time:"70時間",
    charm:"プレイヤー自身が主人公として登場するゼノブレイドシリーズ唯一の作品．難解なストーリーと大規模な探索要素が魅力．1,2,3と直接的な関係はないため，単体でも十分楽しめる．マップがシリーズ随一で圧倒的に広く，全ての土地が一つのワールドとして繋がっているため，ロードの時間がないのも魅力の一つ．人型兵器「ドール」に乗ってのマップ探索も爽快．探索を十分しようとすると，推定クリア時間の倍以上の時間がかかる．"},
  {id:3,date:"2017/1/21",name:"Xenoblade2",
    pro:"果てしない雲海の上に浮かぶ超巨大生物「巨神獣(アルス)」の行き交う世界「アルスト」．世界の中央にそびえ立つ世界樹の上には「楽園」があると言われている．人々は亜種生命体「ブレイド」と共に生活しており，ブレイドを生み出した人間はドライバーとしてブレイドとともに成長していく．",
    outline:"サルベージャーとして働く主人公・レックスは，古代船の引き上げを引き受け，そこで「天の聖杯」ホムラと出会う．レックスは，ホムラとのある約束のために，世界樹の上にあると言われている楽園を目指す．",
    time:"100時間",
    charm:"数多くのブレイドが存在し，それぞれのブレイドで戦闘スタイルが異なる．ブレイドとドライバーが協力して戦う戦闘システムは唯一無二で，奥深い戦闘が楽しめる．ゼノブレイドシリーズの世界が生まれた根幹の理由が明かされ，1の不明点が大きく明かされることになる．"},
  {id:4,date:"2022/7/29",name:"Xenoblade3",
    pro:"相争う二つの巨大な軍事国家「ケヴェス」と「アグヌス」．国民は生まれた時から戦うことを義務付けられており，彼らの寿命は10年．戦場を生き抜いて寿命を全うし，女王の前で「成人の儀」を受けることが彼らの最大の名誉であった．しかし，多くの兵士は戦場で命を落とし「おくりびと」の音色によって粒子となって消えていく．",
    outline:"ケヴェスの兵士ノアは，突如現れた強いエネルギーを持つ物体の調査の任に就き，そこでアグヌスの兵士ミオと対峙する．ある出来事をきっかけに，彼らはこれまでの常識を疑いはじめ，世界の真実を知るための旅に出る．",
    time:"90時間",
    charm:"登場人物の寿命が10年という独特すぎる世界観を持つ今作．命の意味やなぜ生きるのかなど，哲学的なテーマを背骨としてストーリーが進む．主要キャラクター6名の思想や悩みが丁寧に描かれている．戦闘は多少難解だが自由度が高く，シリーズの総決算と言える作品．"},
  {id:5,date:"2027/4",name:"Xenoblade genesis",pro:"公開待ち",outline:"公開待ち",time:"-",charm:"-"},
];

//%%%%%%%%%%%%%%%↓授業資料↓%%%%%%%%%%%%%//

app.get("/keiyo",(req,res)=>{

  res.render('db2',{data:station});
});

app.get("/keiyo_add",(req,res)=>{
  let id=req.query.id;
  let code=req.query.code;
  let name=req.query.name;
  let newdata={id:id,code:code,name:name};
  station.push(newdata);
  res.redirect('/public/keiyo_add.html');
});

//%%%%%%%%%%%%%%%%%↓/report↓%%%%%%%%%//

app.get("/report",(req,res)=>{

  res.render('report.ejs');
})

//%%%%%%%%%%%↓track↓%%%%%%%%%%%%%%%%%%%%//

//一覧表示
app.get("/report/track",(req,res)=>{
//データベースとのやり取り
  res.render('track',{data:track});
});

// Create
app.get("/report/track/create", (req, res) => {
  res.redirect('/public/track_new.html');
});

//read
app.get("/report/track/:number",(req,res)=>{

  const number=req.params.number;
  const detail=track[number];

  res.render('track_detail',{data:detail,number:number});
});//配列内番号で統合するために，numberも一緒に送る

// Delete
app.get("/report/track/delete/:number", (req, res) => {

  track.splice( req.params.number, 1 );
  res.redirect('/report/track' );
});

// Create
app.post("/report/track", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = track.length + 1;
  const location = req.body.location;
  const name = req.body.name;
  const access = req.body.access;
  const time = req.body.time;
  const fee = req.body.fee;
  const note = req.body.note;
  track.push( { id: id, location: location, name: name, access: access, time: time, fee: fee, note: note } );
  console.log( track );
  res.render('track', {data: track} );
});

// Edit
app.get("/report/track/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = track[ number ];
  res.render('track_edit', {number: number, data: detail} );
});

// Update

app.post("/report/track/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  track[req.params.number].location = req.body.location;
  track[req.params.number].name = req.body.name;
  track[req.params.number].access = req.body.access;
  track[req.params.number].time = req.body.time;
  track[req.params.number].fee = req.body.fee;
  track[req.params.number].note = req.body.note;

  console.log( track );
  res.redirect('/report/track' );
});

//%%%%%%%%%%%%↓comic↓%%%%%%%%%%%%%%%%%%//

//一覧表示
app.get("/report/comic",(req,res)=>{
//データベースとのやり取り
  res.render('comic',{data:comic});
});

// Create
app.get("/report/comic/create", (req, res) => {
  res.redirect('/public/comic_new.html');
});

//read
app.get("/report/comic/:number",(req,res)=>{

  const number=req.params.number;
  const detail=comic[number];

  res.render('comic_detail',{data:detail,number:number});
});//配列内番号で統合するために，numberも一緒に送る

// Delete
app.get("/report/comic/delete/:number", (req, res) => {

  comic.splice( req.params.number, 1 );
  res.redirect('/report/comic' );
});

// Create
app.post("/report/comic", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = track.length + 1;
  const genre = req.body.genre;
  const name = req.body.name;
  const outhor = req.body.outhor;
  const first = req.body.first;
  const volume= req.body.volume;
  const summary = req.body.summary;
  comic.push( { id: id, genre: genre, name: name, outhor: outhor, first: first, volume: volume, summary: summary } );
  console.log( comic );
  res.render('comic', {data: comic} );
});

// Edit
app.get("/report/comic/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = comic[ number ];
  res.render('comic_edit', {number: number, data: detail} );
});

// Update

app.post("/report/comic/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  comic[req.params.number].genre = req.body.genre;
  comic[req.params.number].name = req.body.name;
  comic[req.params.number].outhor = req.body.outhor;
  comic[req.params.number].first = req.body.first;
  comic[req.params.number].volume = req.body.volume;
  comic[req.params.number].summary = req.body.summary;

  console.log( comic );
  res.redirect('/report/comic' );
});

//%%%%%%%%%%%↓xeno↓%%%%%%%%%%%%%%%%%%%%//

//一覧表示
app.get("/report/xeno",(req,res)=>{
//データベースとのやり取り
  res.render('xeno',{data:xeno});
});

// Create
app.get("/report/xeno/create", (req, res) => {
  res.redirect('/public/xeno_new.html');
});

//read
app.get("/report/xeno/:number",(req,res)=>{

  const number=req.params.number;
  const detail=xeno[number];

  res.render('xeno_detail',{data:detail,number:number});
});//配列内番号で統合するために，numberも一緒に送る

// Delete
app.get("/report/xeno/delete/:number", (req, res) => {

  xeno.splice( req.params.number, 1 );
  res.redirect('/report/xeno' );
});

// Create
app.post("/report/xeno", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = xeno.length + 1;
  const date = req.body.date;
  const name = req.body.name;
  const pro = req.body.pro;
  const outline = req.body.outline;
  const time = req.body.time;
  const charm = req.body.charm;
  xeno.push( { id: id, date: date, name: name, pro: pro, outline: outline, time: time, charm: charm } );
  console.log( xeno );
  res.render('xeno', {data: xeno} );
});

// Edit
app.get("/report/xeno/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = xeno[ number ];
  res.render('xeno_edit', {number: number, data: detail} );
});

// Update

app.post("/report/xeno/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  xeno[req.params.number].date = req.body.date;
  xeno[req.params.number].name = req.body.name;
  xeno[req.params.number].pro = req.body.pro;
  xeno[req.params.number].outline = req.body.outline;
  xeno[req.params.number].time = req.body.time;
  xeno[req.params.number].charm = req.body.charm;

  console.log( xeno );
  res.redirect('/report/xeno' );
});

//%%%%%%%%%%%%%%%%%%%%↓keiyo2↓%%%%%%%%%%%%%%%%%//

//一覧表示
app.get("/keiyo2",(req,res)=>{
//データベースとのやり取り
  res.render('keiyo2',{data:station2});
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

//read
app.get("/keiyo2/:number",(req,res)=>{

  const number=req.params.number;
  const detail=station2[number];

  res.render('keiyo2_detail',{data:detail,number:number});
});//配列内番号で統合するために，numberも一緒に送る

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {

  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {number: number, data: detail} );
});

// Update

app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

//%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%//

app.listen(8080, () => console.log("Example app listening on port 8080!"));
