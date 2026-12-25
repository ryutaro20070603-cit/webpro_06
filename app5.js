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
    id:1, name:"メジャー",genre:"スポーツ",outhor:"満田拓也",first:"1994/7/20",volume:"78(完)",
    summary:"プロ野球選手本田茂治の息子，茂野吾郎の野球人生を描いた漫画．小学生時代からメジャーリーグでの活躍までが，吾郎の成長と共に描かれている．" 
  },
  {
    id:2, name:"弱虫ペダル",genre:"スポーツ",outhor:"渡邉航",first:"2008/2/21",volume:"103(連載中)",
    summary:"総北高校の自転車部がインターハイでの優勝を目指す物語．頭脳戦が豊富で，かつ全てのキャラクターがとにかく全力を尽くして走るのが魅力．シャウトの癖が強い．" 
  },
  {
id:3, name:"宇宙兄弟",genre:"ドラマ",outhor:"小山宙哉",first:"2007/12/6",volume:"46(完)",
    summary:"南波六太を主人公として，宇宙飛行士の活躍を描いた物語．心に響く発言が多く，自分の視野を広げてくれる漫画．" 
  },
  {
    id:4, name:"ウマ娘シンデレラグレイ",genre:"スポーツ",outhor:"久住太陽",first:"2020/6/11",volume:"24(完)",
    summary:"実際に存在する競走馬オグリキャップのレース生涯を擬人化した女性を通して描いた漫画．レース中は頭脳戦と熱い実力勝負が続き，シリアスとギャグの緩急が良い．" 
  },
  {
    id:5, name:"ひゃくえむ",genre:"スポーツ",outhor:"魚豊",first:"2018/11/6",volume:"5(完)",summary:"天才トガシの陸上競技人生を描いた漫画．競技者の思想が突き詰められていて，読んでいると走る衝動が抑えられなくなる漫画" 
  },
  {
    id:6, name:"囚人リク",genre:"サスペンス",outhor:"瀬口忍",first:"2011/2/10",volume:"38(完)",
    summary:"東京に隕石が落ちて格差社会が出来上がった日本で，そんな日本を作った独裁者に立ち向かう漫画．話が進むごとにキャラクターがどんどん格好良く見えてくるのが魅力．" 
  },
];

let track = [
  {id:1,name:"船橋陸上競技場",location:"船橋市",access:"京成バス千葉ウエストで「市立体育館・市民プール入口」下車徒歩５分",time:"夏季9:00~19:00冬季9:00~17:00",fee:"2時間280円",note:"なし"},
  {id:2,name:"鎌ヶ谷福太郎スタジアム",location:"鎌ヶ谷市",access:"新鎌ヶ谷駅から徒歩25分",time:"夏季5:00~19:00冬季7:00~17:00",fee:"200円",note:"なし"},
  {id:3,name:"夢の島陸上競技場",location:"江東区",access:"新木場駅から徒歩5分",time:"夏季9:00~21:00冬季9:00~17:00",fee:"450円",note:"なし"},
  {id:4,name:"スピアーズ江戸陸フィールド",location:"江戸川区",access:"西葛西駅から徒歩15分",time:"9:00~21:00",fee:"9:00~17:00は230円，以降340円",note:"なし"},
  {id:5,name:"稲毛千葉県総合スポーツセンター第二陸上競技場",location:"稲毛区",access:"スポーツセンター駅から徒歩5分",time:"9:00~17:00",fee:"1時間70円",note:"第一陸上競技場は一般利用不可"},
  {id:6,name:"",location:"八千代市総合グラウンド",access:"村上駅徒歩15分",time:"9:00~21:00",fee:"平日140円，休日160円",note:"なし"},
  {id:7,name:"国府台陸上競技場",location:"市川市",access:"京成バスで「和洋女子大前」下車徒歩２分",time:"9:00~21:00",fee:"市民350円，市民以外950円",note:"なし"},
];

let xeno =[
  {id:1,name:" Xenoblade",date:"2010/6/10",
    pro:"巨神と機神．かつて互いの存亡をかけて戦った二柱の神．壮絶な戦いの果てに神は骸となり，，やがて生命の栄える大地となった",
    outline:"巨神の骸の上で暮らす主人公シュルク．",
    time:"",
    character:"",
    charm:""},
  {id:2,name:"XenobladeX",date:"2015/4/29",pro:"",outline:"",time:"",character:"",charm:""},
  {id:3,name:"Xenoblade2",date:"2017/1/21",pro:"",outline:"",time:"",character:"",charm:""},
  {id:4,name:"Xenoblade3",date:"2022/7/29",pro:"",outline:"",time:"",character:"",charm:""},
  {id:5,name:"Xenoblade genesis",date:"2027/4",pro:"",outline:"",time:"",character:"",charm:""},
];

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

app.get("/report",(req,res)=>{

  res.render('report.ejs');
})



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
  // 本来は削除の確認ページを表示する
  

  // 本来は削除する番号が存在するか厳重にチェックする


  // 本来ならここにDBとのやり取りが入る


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

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});



app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する



  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});





app.listen(8080, () => console.log("Example app listening on port 8080!"));
