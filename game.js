// ===== TU WSTAW SWOJE PLIKI / LINKI =====
const MUZYKA = { spokojna:"spokojna.mp3", walka:"walka.mp3", milosna:"milosna.mp3", radosna:"radosna.mp3", final:"final.mp3" };
const GIF_BAZYLISZKA = "bazyliszek.gif";
const AVATAR_NARRATORA = "mickiewicz.png";
const ONA = "Julia", ON = "Gremlin";
// =======================================

const $ = id => document.getElementById(id);
const ctx = $('c').getContext('2d'); ctx.imageSmoothingEnabled=false;
const mk = (w,h) => Object.assign(document.createElement('canvas'),{width:w,height:h});
const R = (g,x,y,w,h,c) => { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); };
const E = (g,cx,cy,rx,ry,c) => { for(let y=-ry;y<=ry;y++){ const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2)); R(g,cx-w,cy+y,w*2+1,1,c); } };
function P(g,pts,c){ // wielokąt w pikselach
  for(let y=0;y<g.canvas.height;y++){ const xs=[];
    pts.forEach(([x1,y1],i)=>{const [x2,y2]=pts[(i+1)%pts.length]; if((y1<=y)!=(y2<=y)) xs.push(x1+(y-y1)*(x2-x1)/(y2-y1));});
    xs.sort((a,b)=>a-b); for(let i=0;i<xs.length;i+=2) R(g,xs[i],y,Math.round(xs[i+1]-xs[i]),1,c);
  }
}
function outline(src){
  const s=mk(src.width,src.height), sg=s.getContext('2d');
  sg.drawImage(src,0,0); sg.globalCompositeOperation='source-in'; R(sg,0,0,s.width,s.height,'#3a1f33');
  const o=mk(src.width,src.height), g=o.getContext('2d');
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([x,y])=>g.drawImage(s,x,y)); g.drawImage(src,0,0); return o;
}

// ===== POSTACIE =====
function girl(f){
  const c=mk(40,62), g=c.getContext('2d'), a=f==1?2:0, b=f==2?2:0;
  E(g,20,14,11,11,'#f5d76e'); R(g,9,14,23,11,'#f5d76e'); R(g,8,25,25,8,'#fae9a8'); R(g,9,33,23,6,'#fff6da'); R(g,11,39,5,3,'#fffdf2'); R(g,25,39,5,3,'#fffdf2');
  // spodnie baggy i buty w paski
  R(g,14,39,13,5,'#24232b');
  [[12,a],[21,b]].forEach(([x,u])=>{ R(g,x+1,43,7,6,'#24232b'); R(g,x,48,8,9-u,'#24232b'); R(g,x+3,45,1,9-u,'#45434f');
    R(g,x,57-u,8,3,'#fff'); R(g,x,60-u,8,1,'#bbb'); for(let i=2;i<7;i+=2) R(g,x+i,57-u,1,2,'#111'); });
  // biały long sleeve
  R(g,15,26,11,14,'#fff'); R(g,12,27,3,13,'#f4f1f7'); R(g,26,27,3,13,'#f4f1f7'); R(g,15,33,1,6,'#d9d3e3'); R(g,25,33,1,6,'#d9d3e3');
  R(g,12,40,3,3,'#ffd9c0'); R(g,26,40,3,3,'#ffd9c0'); R(g,18,23,5,4,'#f2c3a8');
  E(g,20,16,7,8,'#ffd9c0');
  // włosy z przodu
  R(g,12,9,17,3,'#f5d76e'); R(g,12,12,5,1,'#f5d76e'); R(g,24,12,5,1,'#f5d76e'); R(g,19,6,1,6,'#fff1b8');
  [[11,1],[27,-1]].forEach(([x,d])=>{ R(g,x,12,3,11,'#f5d76e'); R(g,x+d,23,3,8,'#fae9a8'); R(g,x,31,3,6,'#fffdf2'); });
  // zielone oczy
  [15,23].forEach(x=>{ R(g,x,14,3,1,'#4a2b2b'); R(g,x,15,3,3,'#2e9e5b'); R(g,x+1,16,1,2,'#0d3b22'); R(g,x,15,1,1,'#fff'); });
  R(g,13,19,3,1,'#ff9fb0'); R(g,25,19,3,1,'#ff9fb0'); R(g,19,21,3,1,'#e0527a');
  return outline(c);
}
function boy(f){
  const c=mk(40,62), g=c.getContext('2d'), a=f==1?2:0, b=f==2?2:0, S='#f6c29c', Z='#2f8f4e', J='#4a6fa5', H='#e9b949';
  R(g,14,40,13,5,J);
  [[12,a],[21,b]].forEach(([x,u])=>{ R(g,x+1,43,7,6,J); R(g,x,48,8,9-u,J); R(g,x+4,45,1,9-u,'#35507c');
    R(g,x,57-u,8,3,'#fff'); R(g,x,60-u,8,1,'#bbb'); for(let i=2;i<7;i+=2) R(g,x+i,57-u,1,2,'#111'); });
  R(g,14,26,13,15,Z); R(g,10,27,4,14,Z); R(g,27,27,4,14,Z); R(g,14,39,13,2,'#226b39'); R(g,10,41,3,3,S); R(g,28,41,3,3,S); R(g,18,23,5,4,'#e3a987');
  E(g,20,16,8,8,S); E(g,11,17,1,2,S); E(g,29,17,1,2,S);
  E(g,20,8,9,4,H); R(g,11,8,3,11,H); R(g,27,8,3,11,H); R(g,14,10,4,3,H); R(g,23,10,4,3,H); R(g,14,13,2,2,H); R(g,25,13,2,2,H);
  R(g,20,4,1,7,'#9a7420'); R(g,15,6,4,2,'#f7d774'); R(g,22,6,4,2,'#f7d774');
  [15,23].forEach(x=>{ R(g,x,16,3,2,'#1e88e5'); R(g,x+1,16,1,2,'#0b2f66'); R(g,x,16,1,1,'#fff'); });
  R(g,18,20,5,1,'#151515'); R(g,17,22,1,1,'#8a2f3a'); R(g,23,22,1,1,'#8a2f3a'); R(g,18,23,5,1,'#8a2f3a'); R(g,19,22,3,1,'#fff');
  return outline(c);
}
function knight(f){
  const c=mk(40,62), g=c.getContext('2d'), a=f==1?2:0, b=f==2?2:0, M='#b9bec6', D='#7b818c';
  R(g,9,18,5,22,'#f5d76e'); R(g,27,18,5,22,'#fae9a8');
  [[14,a],[22,b]].forEach(([x,u])=>{ R(g,x,42,6,15-u,M); R(g,x,49,6,2,D); R(g,x-1,57-u,8,4,'#5a2f2f'); });
  R(g,13,26,15,17,M); R(g,17,26,7,19,'#14603a'); R(g,13,38,15,2,D); R(g,9,27,4,13,D); R(g,28,27,4,13,D); E(g,12,27,3,3,M); E(g,29,27,3,3,M);
  E(g,20,14,11,12,M); E(g,20,18,7,7,'#ffd9c0'); R(g,12,10,17,3,D); R(g,20,3,1,10,D); E(g,27,3,5,2,'#d81b45');
  [15,23].forEach(x=>{ R(g,x,16,3,3,'#2e9e5b'); R(g,x,16,1,1,'#fff'); }); R(g,19,22,3,1,'#e0527a');
  P(g,[[1,30],[15,30],[15,42],[8,50],[1,42]],'#e8b313'); P(g,[[3,32],[13,32],[13,41],[8,47],[3,41]],'#14603a');
  R(g,5,36,2,2,'#e8b313'); R(g,9,36,2,2,'#e8b313'); R(g,5,38,6,2,'#e8b313'); R(g,7,40,2,2,'#e8b313');
  return outline(c);
}
function basil(){
  const c=mk(80,72), g=c.getContext('2d'), Y='#b5b52a', B='#2196d6';
  P(g,[[34,36],[42,2],[77,7],[68,14],[72,28],[61,29],[58,41],[48,36]],'#7d8c1f');
  [[77,7],[72,28],[58,41]].forEach(([x,y])=>{for(let i=0;i<18;i++) R(g,x+(36-x)*i/18,y+(37-y)*i/18,1,1,'#4f5a10');});
  for(let t=0;t<=1;t+=.02){ const u=1-t, x=u*u*u*30+3*u*u*t*55+3*u*t*t*88+t*t*t*64, y=u*u*u*46+3*u*u*t*78+3*u*t*t*55+t*t*t*30, r=Math.round(9-t*7); E(g,x,y+2,r,r,Y); E(g,x,y-1,r,Math.max(1,r-2),B); }
  P(g,[[57,30],[66,21],[70,35],[65,31]],B);
  E(g,28,45,11,9,B); E(g,21,36,7,11,Y); for(let y=30;y<50;y+=4) R(g,15,y,10,1,'#7d8c1f');
  R(g,24,52,4,13,'#f5a623'); R(g,33,52,4,13,'#e0901a'); R(g,17,64,13,3,'#f5a623'); R(g,28,64,12,3,'#e0901a');
  E(g,21,22,7,8,'#ffe6a3'); [[17,11],[22,9],[27,13]].forEach(([x,y])=>E(g,x,y,3,4,'#d81b45'));
  P(g,[[15,18],[2,22],[9,24],[4,28],[16,27]],'#f5a623'); E(g,14,31,3,5,'#d81b45');
  R(g,17,19,4,4,'#fff200'); R(g,18,20,2,3,'#c00');
  return outline(c);
}
const G=[0,1,2].map(girl), B=[0,1,2].map(boy), BAS=basil(), K=[0,1,2].map(knight);

// ===== TŁO: ZAMEK W MALBORKU =====
const bg=mk(240,180), k=bg.getContext('2d');
['#7fb8cc','#9ccbd4','#bfdcd8','#e2e8cf','#f6e3bd'].forEach((c,i)=>R(k,0,i*18,240,18,c));
[[35,20],[175,28],[205,16]].forEach(([x,y])=>{E(k,x,y,18,6,'#fff6e4');E(k,x+10,y-5,11,6,'#fff6e4');});
const brick='#b9533b', dark='#8e3427', roof='#a9282a';
R(k,75,50,105,42,brick); P(k,[[73,51],[88,33],[162,33],[182,51]],roof);
R(k,112,16,20,60,'#c4603f'); for(let x=112;x<132;x+=5){R(k,x,11,3,6,dark);} R(k,121,2,1,10,'#333');
for(let x=80;x<176;x+=7){R(k,x,58,2,5,'#3d1c18');R(k,x,70,2,5,'#3d1c18');} for(let y=22;y<50;y+=7){R(k,116,y,2,4,'#3d1c18');R(k,125,y,2,4,'#3d1c18');}
for(let x=20;x<230;x+=13) E(k,x,88+x%7,11,11,x%2?'#4f7d3a':'#679649');
R(k,15,95,212,20,'#c4664a'); R(k,15,93,212,4,roof);
[[40,70],[160,58],[222,76]].forEach(([x,t])=>{R(k,x-12,t+14,25,115-t-14,brick);R(k,x+5,t+14,8,115-t-14,dark);P(k,[[x-15,t+15],[x,t-12],[x+16,t+15]],roof);for(let i=-8;i<9;i+=6)R(k,x+i,t+18,2,3,'#f6e3bd');});
E(k,82,108,7,8,'#4a241c'); R(k,75,108,15,7,'#4a241c');
R(k,0,115,240,5,'#73a548'); R(k,0,120,240,26,'#69b3c4');
k.save(); k.globalAlpha=.35; k.translate(0,235); k.scale(1,-1); k.drawImage(bg,0,90,240,25,0,90,240,25); k.restore();
for(let i=0;i<40;i++) R(k,(i*67)%230,122+(i*11)%22,8,1,'#cdeaf0');
R(k,0,146,240,34,'#78ad45'); R(k,0,155,240,18,'#e3cfa0');
for(let i=0;i<90;i++){ R(k,(i*37)%240,157+(i*7)%14,2,1,'#c6ad7c'); R(k,(i*53)%240,i%2?147+i%7:174+i%5,2,2,['#fff','#ff8fb1','#4f7d3a'][i%3]); }

// ===== TELEFON, SZPITAL, PĄCZEK, NARRATOR =====
const fon=(()=>{ const c=mk(24,40), g=c.getContext('2d');
  P(g,[[5,1],[19,1],[22,5],[21,28],[17,39],[7,39],[3,28],[2,5]],'#e8308c'); R(g,4,5,2,23,'#ff74b8'); R(g,18,5,2,23,'#b01a66');
  R(g,9,3,6,1,'#4a0d2e'); R(g,5,6,14,13,'#ffb3d6'); R(g,6,7,12,10,'#2c4a1c'); R(g,7,8,10,8,'#a8d86a'); R(g,8,9,3,2,'#e4ffc4'); R(g,9,12,7,1,'#3f6a28');
  R(g,9,20,6,2,'#6ec6ff'); for(let i=0;i<12;i++) R(g,6+i%3*5,24+Math.floor(i/3)*3,3,2,'#ffd0e8'); return outline(c); })();
const hosp=mk(240,180), q=hosp.getContext('2d');
R(q,0,0,240,180,'#aedbe6'); [[35,30],[200,45]].forEach(([x,y])=>{E(q,x,y,22,8,'#fff');E(q,x+8,y-7,11,8,'#fff');});
const okna=(x,y,n,m)=>{ for(let i=0;i<n;i++) for(let j=0;j<m;j++) R(q,x+i*16,y+j*20,9,11,'#6d7f94'); };
R(q,14,70,212,82,'#dfe3e8'); okna(24,80,4,3); okna(164,80,4,3);
R(q,80,34,80,118,'#fbfbfd'); R(q,74,29,92,9,'#d9482f'); okna(88,48,5,3);
E(q,120,24,14,14,'#d9482f'); R(q,117,15,7,19,'#fff'); R(q,111,21,19,7,'#fff');
R(q,96,108,48,9,'#d9482f'); R(q,102,117,36,35,'#4b5563'); R(q,119,117,2,35,'#cbd5e1');
E(q,226,132,13,16,'#7cb342'); R(q,224,146,4,18,'#6d4c41');
R(q,0,152,240,28,'#8d9096'); for(let x=8;x<240;x+=26) R(q,x,171,14,2,'#fff');
R(q,4,126,46,30,'#fff'); R(q,50,136,14,20,'#fff'); R(q,52,139,9,8,'#7fb8cc'); R(q,4,146,60,4,'#d9482f'); R(q,23,131,4,12,'#d9482f'); R(q,19,135,12,4,'#d9482f'); E(q,15,157,6,6,'#222'); E(q,50,157,6,6,'#222');
const donut=(()=>{ const c=mk(64,66), g=c.getContext('2d');
  R(g,52,14,4,36,'#555'); R(g,52,12,10,4,'#222'); R(g,12,46,44,5,'#37474f'); R(g,9,50,4,11,'#555');
  E(g,42,50,14,14,'#222'); E(g,42,50,10,10,'#cfd8dc'); R(g,32,50,21,1,'#555'); R(g,42,40,1,21,'#555'); E(g,11,61,4,4,'#222');
  E(g,30,30,27,19,'#96414f'); E(g,30,27,27,18,'#b86156'); E(g,30,24,27,17,'#ff6f9c'); E(g,30,23,21,12,'#ffabb9'); E(g,30,23,17,9,'#ff6f9c'); E(g,30,21,8,4,'#96414f');
  [[14,18,'#ffd000'],[22,11,'#8ff0ff'],[38,11,'#4a5aa8'],[47,19,'#ffd000'],[10,27,'#fff8a0'],[50,28,'#8ff0ff'],[30,38,'#ffd000'],[42,34,'#fff8a0']].forEach(([x,y,k])=>R(g,x,y,3,2,k));
  [19,35].forEach((x,i)=>{ R(g,x,28,6,5,'#fff'); R(g,x+2,30,3,3,'#111'); R(g,x+(i?0:3),26,3,2,'#3a1f33'); R(g,x+(i?3:0),25,3,2,'#3a1f33'); });
  return outline(c); })();
const mick=new Image(); mick.src=AVATAR_NARRATORA;
const mickPixel=(()=>{ const c=mk(24,24), g=c.getContext('2d');
  E(g,12,9,9,8,'#4a3428'); R(g,3,9,4,8,'#4a3428'); R(g,17,9,4,8,'#4a3428'); E(g,12,12,6,7,'#f0c8a8'); R(g,6,5,9,3,'#4a3428');
  R(g,8,11,2,2,'#2b2b2b'); R(g,14,11,2,2,'#2b2b2b'); R(g,6,13,1,5,'#4a3428'); R(g,17,13,1,5,'#4a3428'); R(g,10,16,5,1,'#9c5a50');
  R(g,4,20,17,4,'#20202a'); R(g,9,19,7,3,'#fff'); R(g,11,21,3,3,'#eee'); return c; })();

// ===== STAN I RYSOWANIE =====
const s={scene:'park',gx:20,bx:185,boy:false,couple:0,phone:true,hearts:false,shield:false,bas:0,beam:0,target:null,done:null,dir:0,walking:false};
let parts=[], tick=0;
function sprite(set,x,moving,flip){
  const f=moving?1+(Math.floor(tick/9)%2):0;
  ctx.save(); ctx.translate(Math.round(x),0); if(flip)ctx.scale(-1,1); ctx.drawImage(set[f],-20,108); ctx.restore();
}
function heart(x,y,c){ R(ctx,x,y,2,2,c); R(ctx,x+3,y,2,2,c); R(ctx,x,y+1,5,2,c); R(ctx,x+1,y+3,3,1,c); R(ctx,x+2,y+4,1,1,c); }
// ===== MIASTO I SKLEP =====
const city=mk(240,180), t=city.getContext('2d');
R(t,0,0,240,150,'#6fa8c9'); [[40,30],[120,18],[150,34]].forEach(([x,y])=>{E(t,x,y,20,8,'#eef6f8');E(t,x+9,y-7,11,8,'#eef6f8');});
const house=(x,y,w,c)=>{ R(t,x,y,w,150-y,c); R(t,x-2,y-6,w+4,7,'#39404f');
  for(let j=y+6;j<150;j+=5) R(t,x,j,w,1,'#0002');
  for(let i=x+6;i<x+w-8;i+=16) for(let j=y+9;j<115;j+=24){ R(t,i,j,10,15,'#e8dcc0'); R(t,i+1,j+1,8,13,'#3f6077'); R(t,i+5,j+1,1,13,'#e8dcc0'); } };
house(108,52,48,'#a4523a'); house(160,74,40,'#c08a55'); house(204,60,40,'#8f3c33');
E(t,162,66,16,18,'#4e8a3f'); R(t,160,82,4,68,'#5b3a26'); R(t,214,118,18,32,'#6e2a28'); R(t,206,108,34,8,'#c93434');
R(t,190,88,2,62,'#222'); E(t,191,86,4,4,'#ffe28a');
R(t,0,150,240,14,'#b9b6b0'); R(t,0,164,240,16,'#41454f'); for(let x=104;x<150;x+=10) R(t,x,167,6,13,'#ddd');
R(t,196,157,40,10,'#b23a34'); R(t,204,149,22,9,'#b23a34'); R(t,207,151,7,6,'#9fd8e8'); R(t,217,151,7,6,'#9fd8e8'); E(t,204,167,4,4,'#111'); E(t,228,167,4,4,'#111');
R(t,0,44,104,106,'#7d8288'); R(t,0,52,104,3,'#a9adb3'); R(t,3,66,30,20,'#14452a'); R(t,36,66,65,20,'#14452a');
for(let x=4;x<100;x+=25){ R(t,x,96,23,54,'#cfd4d8'); R(t,x+2,98,19,50,'#2b2a2e');
  for(let y=108;y<140;y+=11){ R(t,x+2,y+6,19,2,'#8a6b45'); for(let i=3;i<19;i+=4) R(t,x+i,y,2,6,['#d9c27a','#7fb3c8','#c97a5a'][(i+y)%3]); } }
R(t,93,120,2,16,'#cfd4d8'); E(t,14,143,5,4,'#0b0b0d'); E(t,18,137,3,3,'#0b0b0d'); R(t,17,136,1,1,'#ffc400'); R(t,19,136,1,1,'#ffc400');
function sign(){ ctx.textAlign='center'; ctx.fillStyle='#fff'; ctx.font="700 7px 'Pixelify Sans'"; ctx.fillText('6-23/7',18,78,26);
  ctx.fillStyle='#9dff7a'; ctx.font="700 15px 'Pixelify Sans'"; ctx.fillText('żabka',68,80,56); }

// ===== NOC NA DACHU =====
const night=mk(240,180), n=night.getContext('2d');
['#070b2e','#0b1242','#101a55','#172566','#213372'].forEach((c,i)=>R(n,0,i*36,240,36,c));
for(let i=0;i<70;i++) R(n,(i*97)%240,(i*41)%110,i%11?1:2,i%11?1:2,'#dfe8ff');
E(n,198,32,18,18,'#f4ecd0'); E(n,192,26,4,4,'#d8ceae'); E(n,204,39,5,4,'#d8ceae');
[[30,100],[60,106],[200,96]].forEach(([x,y])=>E(n,x,y,30,7,'#28397a'));
[[0,88,34],[30,112,26],[182,114,28],[208,82,32]].forEach(([x,y,w])=>{ R(n,x,y,w,180-y,'#0c1030'); for(let i=x+4;i<x+w-4;i+=9) for(let j=y+6;j<155;j+=13) R(n,i,j,4,6,(i+j)%3?'#ffc857':'#1c2250'); });
R(n,0,160,240,20,'#2a2d4a'); R(n,0,160,240,3,'#565a80'); for(let x=0;x<240;x+=20) R(n,x,163,1,17,'#171a30');

// ===== BUZIAK =====
const kiss=(()=>{ const c=mk(80,62), g=c.getContext('2d'), Y='#f5d76e', H='#e9b949';
  E(g,53,24,13,14,Y); R(g,50,26,17,20,Y); R(g,52,44,15,10,'#fae9a8'); R(g,54,52,12,6,'#fffdf2');
  R(g,22,36,18,26,'#2f8f4e'); R(g,42,36,17,26,'#fff'); R(g,30,31,7,6,'#e3a987'); R(g,44,31,6,6,'#f2c3a8');
  E(g,31,23,9,11,'#f6c29c'); E(g,50,24,9,11,'#ffd9c0');
  E(g,29,13,10,5,H); R(g,19,13,6,15,H); R(g,33,14,4,4,H); R(g,30,9,1,8,'#9a7420');
  E(g,52,13,10,5,Y); R(g,56,13,6,20,Y); R(g,44,14,8,3,Y);
  [[33,22],[45,23]].forEach(([x,y])=>{ R(g,x,y,4,1,'#3a1f33'); R(g,x+1,y+1,2,1,'#3a1f33'); });
  R(g,30,26,4,2,'#ff9fb0'); R(g,48,27,4,2,'#ff9fb0'); R(g,35,28,4,1,'#151515'); R(g,40,30,2,1,'#c4525f');
  R(g,35,44,16,5,'#2f8f4e'); R(g,51,44,3,5,'#f6c29c'); R(g,31,51,17,5,'#fff'); R(g,28,51,3,5,'#ffd9c0');
  return outline(c); })();
function firework(){
  const x=20+Math.random()*200, y=15+Math.random()*70, c=`hsl(${Math.random()*360} 100% 70%)`;
  for(let i=0;i<36;i++){ const a=i/36*6.283, v=.4+Math.random()*.8; parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c,life:70}); }
}
function boom(x,y,k=['#fff','#ffd54f','#ff7043','#777']){ for(let i=0;i<90;i++){ const a=Math.random()*6.283, v=Math.random()*2.5; parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.5,c:k[i%4],life:45}); } s.shake=30; }
function loop(){
  tick++; s.walking=false;
  if(s.target!==null && s.dir){ s.gx=Math.max(Math.min(s.from,s.target),Math.min(Math.max(s.from,s.target),s.gx+s.dir*.8)); s.walking=true;
    if(Math.abs(s.gx-s.target)<.5){ s.target=null; s.walking=false; s.done(); } }
  if(s.couple) s.bx=s.gx+19*s.couple;
  ctx.save();
  if(s.shake>0){ s.shake--; ctx.translate(Math.random()*6-3,Math.random()*6-3); }
  if(s.scene=='kiss'){
    ctx.drawImage(night,0,0);
    if(tick%35==0) firework();
    ctx.drawImage(kiss,40,40+Math.round(Math.sin(tick/25)),160,124);
    heart(118,30+Math.sin(tick/15)*3,'#ff2d55');
    for(let i=0;i<5;i++) heart(112+Math.sin(tick/30+i*2)*30, 80-(tick/2+i*13)%60, '#ff4d7e');
    ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.font="700 14px 'Pixelify Sans'"; ctx.fillText('Szczęśliwego 2027! 🎆',100,14);
  } else {
    if(s.scene=='shop'){ ctx.drawImage(city,0,0); sign(); } else ctx.drawImage(s.scene=='hospital'||s.scene=='donut'?hosp:bg,0,0);
    if(s.scene=='boss') R(ctx,0,0,240,180,'rgba(70,0,40,.45)');
    if(s.phone&&s.scene=='park'){ ctx.drawImage(fon,180,134); if(tick%40<20) heart(190,126,'#fff'); }
    if(s.paczek) ctx.drawImage(donut,162,104+Math.round(Math.sin(tick/8)));
    if(s.bas){ if(s.fall<101){ s.fall+=4; if(s.fall>=101){ s.fall=101; boom(195,170); } }
      ctx.globalAlpha=Math.min(1,s.bas); ctx.drawImage(BAS,158,s.fall); ctx.globalAlpha=1; if(s.bas<1) s.bas=Math.max(0,s.bas-.02); }
    if(s.boy) sprite(B,s.bx,(s.couple&&s.walking)||s.running,false);
    sprite(s.armor?K:G,s.gx,s.walking,false);
    if(s.nurse){ const x=Math.round(s.gx)-7; R(ctx,x,107,15,7,'#3a1f33'); R(ctx,x+1,108,13,5,'#fff'); R(ctx,x+6,108,3,5,'#d9482f'); R(ctx,x+5,109,5,3,'#d9482f'); }
    if(s.sword){ for(let i=0;i<22;i++) R(ctx,s.gx+10+i,148-i,3,2,'#e6eef5'); R(ctx,s.gx+8,145,8,3,'#8a6b45'); }
    if(s.slash>0){ s.slash--; for(let i=0;i<50;i++) R(ctx,160+i,110+i*1.1,5,3,'#fff'); }
    if(s.couple){ const l=Math.min(s.gx,s.bx); R(ctx,l+7,149,6,3,'#ffd9c0'); heart(l+8,100+Math.sin(tick/20)*2,'#ff4d7e'); }
    if(s.hearts) for(let i=0;i<5;i++) heart(s.gx-14+i*6, 108-(tick/2+i*13)%40, '#ff4d7e');
    if(s.beam>0){ s.beam--; R(ctx,s.gx+14,136,170-s.gx,7,'#ff80ab'); R(ctx,s.gx+14,138,170-s.gx,3,'#fff'); for(let i=0;i<9;i++) heart(165+Math.random()*50,110+Math.random()*50,'#fff'); }
  }
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.01;p.life--;R(ctx,p.x,p.y,2,2,p.c);}); parts=parts.filter(p=>p.life>0);
  ctx.restore();
  requestAnimationFrame(loop);
}

// ===== FABUŁA =====
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function face(who){
  const f=$('face').getContext('2d'); f.imageSmoothingEnabled=false; f.clearRect(0,0,48,48);
  if(who=='Narrator'){ if(mick.complete&&mick.naturalWidth){ const m=Math.min(mick.width,mick.height); f.drawImage(mick,(mick.width-m)/2,0,m,m,0,0,48,48); } else f.drawImage(mickPixel,0,0,48,48); return; }
  if(who=='Bazyliszek') f.drawImage(BAS,0,4,36,36,0,0,48,48);
  else if(who) f.drawImage(who==ON?B[0]:s.armor?K[0]:G[0],8,3,24,24,0,0,48,48);
}
function info(who,t){ face(who); $('text').innerHTML=(who?`<b>${who}:</b> `:'')+t; }
function say(who,t){ info(who,t); return new Promise(r=>{ $('next').hidden=false; $('next').onclick=()=>{$('next').hidden=true;r();}; }); }
function walk(x,t){ info('',t); return new Promise(r=>{ s.from=s.gx; s.target=x; s.done=r; }); }
function act(label){ return new Promise(r=>{ const b=$('act'); b.textContent=label; b.hidden=false; b.onclick=()=>{b.hidden=true;r();}; }); }
// Gdy brakuje pliku mp3, gra pikselowa melodyjka: [tempo ms, brzmienie, melodia, bas, co ile nut bas]
const NUTY={
  spokojna:[330,'triangle',[72,0,76,79,0,76,74,0,69,0,72,76,0,74,72,0],[48,55,45,52,53,48,43,55],4],
  walka:[125,'square',[69,69,72,69,76,0,75,74,69,69,72,69,79,77,76,72],[45,45,45,48,41,41,43,44],2],
  milosna:[360,'sine',[76,79,83,0,81,79,76,0,74,77,81,0,79,76,72,0],[48,55,52,59,53,60,55,50],2],
  radosna:[170,'square',[72,76,79,84,0,79,84,0,77,81,84,0,79,83,86,0],[48,55,53,55],4],
  final:[240,'triangle',[79,76,72,76,81,0,79,0,77,74,71,74,84,0,0,0],[48,52,53,57,55,50,48,55],2]};
let ac, timer, gra;
function note(m,dur,type,vol){ if(!m||!ac) return; const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
  o.type=type; o.frequency.value=440*2**((m-69)/12); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t+dur); }
function synth(name){ const [ms,type,mel,bas,co]=NUTY[name], vol=type=='square'?.035:.09; let i=0; clearInterval(timer);
  timer=setInterval(()=>{ note(mel[i%mel.length],ms*1.8/1000,type,vol); if(i%co==0) note(bas[i/co%bas.length],ms*co*.9/1000,'triangle',.08); i++; },ms); }
function music(name){
  if(gra==name) return; gra=name; clearInterval(timer);
  ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume();
  const m=$('music'); m.onerror=()=>{ if(gra==name) synth(name); }; m.src=MUZYKA[name]; m.play().catch(()=>{});
}
function ping(){ note(88,.15,'square',.08); setTimeout(()=>note(93,.3,'square',.08),130); }
function phone(html){ $('phoneWrap').hidden=false;
  $('phone').innerHTML='<div class="ear"></div><div class="lcd">'+html+'</div><button id="pb">Dalej ▶</button><div class="keys">'+[...'123456789*0#'].map(k=>`<i>${k}</i>`).join('')+'</div>';
  return new Promise(r=>$('pb').onclick=r); }
async function story(){
  s.scene='hospital'; s.gx=90; s.nurse=true;
  await say('Narrator','Dawno, dawno temu za polami Grunwaldu rozpościerała się piękna mieścina, a w tym mieście mieszkała piękna dziewczyna.');
  await say('Narrator','Julia walczyła w swoim życiu z wieloma bestiami o różnych kształtach i zawsze nosiła ze sobą srebro, bo była wiedźminem ze szkoły Kota.');
  music('walka'); s.scene='donut'; s.gx=40; s.paczek=1; s.sword=true;
  await walk(135,'Bestia na wózku! Podejdź do niej ▶');
  await act('⚔️ Pokonaj pączka');
  s.slash=15; await wait(300); s.paczek=0; boom(192,135,['#ff6f9c','#ffd000','#8ff0ff','#b86156']); await wait(1100);
  music('spokojna');
  await say('Narrator','Julia po kolejnej wygranej walce, strudzona, wracała do domu, gdy nagle dostała powiadomienie na telefon.');
  s.scene='park'; s.nurse=false; s.sword=false; s.gx=20; ping();
  await say(ONA,'Cholera, gdzie mój telefon?!');
  await walk(172,'Przytrzymaj ▶ (lub strzałkę) i znajdź telefon.');
  info('','O, jest!'); await act('📱 Podnieś telefon'); s.phone=false;
  await phone('<span>12:00</span><b>🔥 Tinder</b><span>Masz nową wiadomość!</span>');
  await phone('<b>🔥 Tinder</b><span>grasz w kloce? 🧱</span>');
  $('phoneWrap').hidden=true;
  await say(ONA,'Znowu jakiś gremlin do mnie pisze.');
  s.hearts=true; music('milosna'); await say(ONA,'…ale w sumie to słodki gremlin. 🥰'); s.hearts=false;
  music('spokojna'); info('','Jakiś czas później, w wielkim mieście…'); await wait(1500);
  s.scene='shop'; s.gx=215; s.boy=true; s.bx=50;
  await walk(69,'Idź w lewo ◀, by iść na randkę z Gremlinem.');
  s.couple=-1; s.hearts=true; music('milosna');
  await say(ON,'Sorry, zgubiłem się trochę… w Twoich oczach. 😊');
  await say(ON,'To co, gramy w kloce? 🧱');
  await say(ONA,'No pewnie! Tylko nie płacz, jak przegrasz. 😏');
  music('spokojna');
  await say('Narrator','I tak Julia poznała swojego rycerza z bajki… W tej bajce rycerz nie nosił lśniącej zbroi, ale łeb i tak miał wiecznie zakuty.');
  s.hearts=false; s.scene='park'; s.gx=40;
  await walk(110,'Przejdźcie się razem za rączkę ▶');
  music('walka'); s.couple=0; s.scene='boss'; s.gx=80; s.bx=22; s.fall=-90; s.bas=1;
  info('','COŚ SPADA Z NIEBA!!! 💥'); await wait(1100);
  const gif=$('gif'); gif.onerror=()=>gif.hidden=true; gif.src=GIF_BAZYLISZKA; gif.hidden=false;
  await say('Bazyliszek','Zabijam wzzzrokiem! 👁️👁️');
  await say(ON,'O nie… Ratunku!');
  s.armor=true; boom(s.gx,140);
  await say(ONA,'Nie martw się, ja Cię obronię! ⚔️🛡️');
  await walk(128,'Podejdź do bazyliszka!');
  await act('⚔️ Pokonaj bazyliszka');
  s.beam=50; s.bas=.99; gif.hidden=true; await wait(1400); s.armor=false;
  info('','Gremlin biegnie do swojej bohaterki…'); s.running=true;
  while(s.bx<s.gx-19){ s.bx+=2; await wait(20); }
  s.running=false; s.couple=-1; music('radosna');
  await say(ON,'Dziękuję za ocalenie życia! ❤️');
  await say(ONA,'Nie ma sprawy, niunia. 😘');
  s.scene='park';
  await walk(190,'Idźcie razem dalej ▶');
  music('final'); info('','Kliknij TAK albo NIE 👆'); $('ask').hidden=false;
}
let tries=0;
function dodge(){
  const n=$('no'); if(++tries>4){ n.textContent='no dobra, TAK 💖'; n.style.transform=''; n.onclick=finale; return; }
  n.style.transform=`translate(${Math.random()*120-60}px,${Math.random()*80-20}px)`;
}
function finale(){
  $('ask').hidden=true; $('L').hidden=$('R').hidden=true; $('pad').style.justifyContent='center'; act('🔁 Zagraj jeszcze raz').then(()=>location.reload()); s.scene='kiss'; music('final'); firework();
  info('','Czekam na Ciebie w 2027 i na naszego noworocznego kissa 💋');
}
$('no').onclick=dodge; $('yes').onclick=finale;
$('go').onclick=()=>{ $('start').hidden=true; music('spokojna'); story(); };
[['L',-1],['R',1]].forEach(([id,d])=>{ const b=$(id); b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);s.dir=d;}; b.onpointerup=b.onpointercancel=()=>s.dir=0; b.oncontextmenu=e=>e.preventDefault(); });
onkeydown=e=>{ if(e.key=='ArrowLeft')s.dir=-1; if(e.key=='ArrowRight')s.dir=1; };
onkeyup=e=>{ if(e.key.startsWith('Arrow'))s.dir=0; };
loop();
