/* 평면도 그리기 — 그림 파일 없이 선과 무늬로만 그린다. 좌표 1 = 분양 평면도 1픽셀 = 17.8mm */
const Plan2D=(()=>{
  const tiles={};
  const rnd=s=>()=>((s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0),((s^s>>>13)>>>0)/4294967296);
  const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  const mix=(c,k)=>{const h=hex(c);return 'rgb('+h.map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))))).join(',')+')'};
  const lum=c=>{const h=hex(c);return (h[0]*.3+h[1]*.59+h[2]*.11)/255};
  const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

  /* 무늬 한 장(가로 w × 세로 h 픽셀 단위)을 s배로 만들어 둔다 */
  function tile(key,w,h,s,draw){
    const k=key+'@'+s; if(tiles[k])return tiles[k];
    const c=cv(Math.round(w*s),Math.round(h*s)),g=c.getContext('2d'); g.scale(s,s); draw(g,w,h,rnd([...key].reduce((a,ch)=>a*31+ch.charCodeAt(0)|0,7)));
    return tiles[k]={c,s};
  }
  function fillPat(g,k,t,rot){
    const p=g.createPattern(t.c,'repeat'); const m=new DOMMatrix(); if(rot)m.rotateSelf(90); m.scaleSelf(1/t.s,1/t.s); p.setTransform(m); return p;
  }
  /* 바닥재: 원래 마루 + 바꿔 볼 수 있는 마감 */
  const FINISH={
    orig:{n:'원래 마루',k:'wood'},
    oak:{n:'밝은 오크',k:'wood',c:'#dcc09a'}, natural:{n:'내추럴 오크',k:'wood',c:'#c79f70'}, walnut:{n:'월넛',k:'wood',c:'#8a6348'}, ash:{n:'그레이 애쉬',k:'wood',c:'#b7b1a8'},
    herring:{n:'헤링본',k:'herring',c:'#cfae83'},
    porcelain:{n:'포세린 타일',k:'tile',c:'#dcd7ce'}, marble:{n:'대리석 타일',k:'marble',c:'#eeedea'}
  };
  function wood(g,w,h,r,c){
    const d=lum(c)<.55; g.fillStyle=c; g.fillRect(0,0,w,h);
    for(let y=0;y<h-.01;y+=5){
      let x=-r()*50; const x0=x;
      while(x<w){
        const L=30+r()*44, v=(r()-.5)*.075; g.fillStyle=mix(c,v+.012); g.fillRect(x,y,L,5); if(x+L>w)g.fillRect(x-w,y,L,5);
        for(let i=0;i<7;i++){const yy=y+.3+r()*4.2,a=x+r()*L*.6,l=6+r()*L*.6; g.fillStyle=r()<.55?`rgba(70,45,25,${.035+r()*.06})`:`rgba(255,250,240,${.10+r()*.16})`; g.fillRect(a,yy,l,.35+r()*.45); if(a+l>w)g.fillRect(a-w,yy,l,.5)}
        g.fillStyle=d?'rgba(0,0,0,.24)':'rgba(80,55,35,.11)'; g.fillRect(x+L-.3,y,.45,5); if(x+L>w)g.fillRect(x+L-.3-w,y,.45,5);
        x+=L;
      }
      g.fillStyle=d?'rgba(0,0,0,.22)':'rgba(80,55,35,.12)'; g.fillRect(0,y+4.6,w,.45); g.fillStyle='rgba(255,250,240,.22)'; g.fillRect(0,y,w,.4);
    }
  }
  function herring(g,w,h,r,c){ // 90×450mm 를 지그재그로
    g.fillStyle=mix(c,-.12); g.fillRect(0,0,w,h); const b=5,L=20;
    for(let i=-2;i<w/b+6;i++)for(let j=-2;j<h/(L*2)*2+4;j++){
      const seed=rnd((((i%8)+8)%8)*97+(((j%4)+4)%4)*13+5);
      const x=i*b,y=j*L*1+((i%4+4)%4)*b;
      if(((i+j)%2+2)%2)continue;
      g.fillStyle=mix(c,(seed()-.5)*.14); g.fillRect(x+.2,y+.2,b-.4,L-.4);
    }
  }
  function speck(g,w,h,r,c,dark){
    g.fillStyle=c; g.fillRect(0,0,w,h);
    for(let i=0;i<w*h*.8;i++){const s=.3+r()*.45; g.fillStyle=r()<.5?(dark?`rgba(0,0,0,${.12+r()*.3})`:`rgba(110,98,72,${.05+r()*.17})`):`rgba(255,255,255,${.06+r()*(dark?.16:.3)})`; g.fillRect(r()*w,r()*h,s,s)}
  }
  const lines=(g,xs,ys,r,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const x of xs)if(x>r[0]+1.4&&x<r[0]+r[2]-1.4){g.moveTo(x,r[1]);g.lineTo(x,r[1]+r[3])}for(const y of ys)if(y>r[1]+1.4&&y<r[1]+r[3]-1.4){g.moveTo(r[0],y);g.lineTo(r[0]+r[2],y)}g.stroke()};
  const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};

  function draw(g,P,o){
    const k=o.k||2, S=k>4?8:k>1.6?4:2, sh=(b,c)=>{g.shadowBlur=b*k;g.shadowColor=c;g.shadowOffsetX=g.shadowOffsetY=0}, nosh=()=>{g.shadowBlur=0;g.shadowColor='transparent'};
    const cls=P.tone?(P.fam==='99'?99:66):84, rect=(r,c)=>{g.fillStyle=c;g.fillRect(r[0],r[1],r[2],r[3])};
    const speckP=(c,d)=>fillPat(g,k,tile('sp'+c,40,40,S,(a,w,h,r)=>speck(a,w,h,r,c,d)));
    const wallPath=()=>{g.beginPath();for(const q of P.wall){q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}};
    const wallX=()=>{g.beginPath();for(const q of P.wallx||[]){q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}g.fill()};
    const floorPath=()=>{g.beginPath();for(const r of P.floor)g.rect(r[0]-.7,r[1]-.7,r[2]+1.4,r[3]+1.4);if(P.id==='99B'){g.moveTo(566,97);g.lineTo(625,81);g.lineTo(627,99);g.lineTo(566,99);g.closePath()}};
    g.save(); g.lineJoin='miter'; g.lineCap='butt';

    /* 1. 마루 */
    const fin=FINISH[o.floor]||FINISH.orig, wc=fin.c||P.wood[0];
    g.save(); floorPath(); g.clip('nonzero');
    if(fin.k==='wood') g.fillStyle=fillPat(g,k,tile('w'+wc,240,120,S,(a,w,h,r)=>wood(a,w,h,r,wc)),P.dir);
    else if(fin.k==='herring') g.fillStyle=fillPat(g,k,tile('h'+wc,40,40,S,(a,w,h,r)=>herring(a,w,h,r,wc)));
    else g.fillStyle=fin.k==='tile'?speckP(wc):wc;
    g.fillRect(-20,-20,P.W+40,P.H+40);
    if(fin.k==='tile'||fin.k==='marble'){
      const p=33.7,xs=[],ys=[]; for(let x=9;x<P.W;x+=p)xs.push(x); for(let y=9;y<P.H;y+=p)ys.push(y);
      if(fin.k==='marble')veins(g,[0,0,P.W,P.H],'rgba(150,146,140,.28)',90);
      lines(g,xs,ys,[0,0,P.W,P.H],.5,'rgba(120,112,100,.4)');
    }
    /* 2. 타일 바닥 */
    if(P.id==='99B')tiled([560,78,70,21,P.bal[0][4]],P.grid.bal[0],'rgba(255,252,246,.72)',.75);
    P.bal.forEach((r,i)=>{const gd=r[3]<15?P.grid.bal[Math.max(0,i-1)]:P.grid.bal[i]; tiled(r,gd,'rgba(255,252,246,.72)',.75)});
    P.bath.forEach((r,i)=>tiled(r,P.grid.bath[i],'rgba(255,255,255,.55)',.8));
    function tiled(r,gd,lc,lw){
      g.save(); g.beginPath(); g.rect(r[0]-.6,r[1]-.6,r[2]+1.2,r[3]+1.2); g.clip(); rect([r[0]-1,r[1]-1,r[2]+2,r[3]+2],r[r.length-1]);
      const xs=[],ys=[]; for(let x=gd[0][1];x<r[0]+r[2];x+=gd[0][0])xs.push(x); for(let y=gd[1][1];y<r[1]+r[3];y+=gd[1][0])ys.push(y);
      const q=rnd(r[0]*7+r[1]|0); for(let x=gd[0][1]-gd[0][0];x<r[0]+r[2];x+=gd[0][0])for(let y=gd[1][1]-gd[1][0];y<r[1]+r[3];y+=gd[1][0]){g.fillStyle=q()<.5?`rgba(255,255,255,${q()*.05})`:`rgba(60,50,45,${q()*.035})`;g.fillRect(x,y,gd[0][0],gd[1][0])}
      lines(g,xs,ys,r,lw,lc); g.restore();
    }
    /* 현관·팬트리 바닥 */
    P.hall.forEach((r,i)=>{const c=r[r.length-1]; g.save(); g.beginPath(); g.rect(r[0]-.5,r[1]-.5,r[2]+1,r[3]+1); g.clip(); rect([r[0]-1,r[1]-1,r[2]+2,r[3]+2],c);
      const gray=lum(c)<.8; veins(g,r,gray?'rgba(255,255,255,.42)':'rgba(150,148,142,.17)',gray?6:7,i+P.W);
      lines(g,P.hl[i][0],P.hl[i][1],r,.7,gray?'rgba(255,255,255,.6)':'rgba(140,136,128,.38)'); g.restore()});
    { const e=P.ent; const v=e[3]>e[2]; g.fillStyle=P.hall[0][P.hall[0].length-1]; } 
    P.sill.forEach(r=>{const c=r[r.length-1]; g.fillStyle=speckP(c,lum(c)<.4); g.fillRect(r[0],r[1],r[2],r[3]); g.strokeStyle='rgba(60,50,40,.28)'; g.lineWidth=.5; g.strokeRect(r[0],r[1],r[2],r[3])});
    /* 3. 다용도실 세탁기 자리 선, 샤워부스 경계 */
    g.strokeStyle='rgba(70,58,50,.34)'; g.lineWidth=2.1; g.beginPath(); P.ll.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke();
    for(const r of P.glass){g.strokeStyle='rgba(50,46,44,.34)';g.lineWidth=1.6;g.beginPath();g.moveTo(r[0],r[1]+.5);g.lineTo(r[0]+r[2],r[1]+.5);g.stroke()}
    /* 4. 벽 그늘 (바닥 위에만) */
    g.restore(); g.save(); floorPath(); g.clip('nonzero'); sh(3.2,'rgba(48,36,26,.62)'); g.fillStyle='#000'; wallPath(); g.fill('evenodd'); wallX(); nosh(); g.restore();

    /* 5. 창 */
    for(const w of P.win) P.fam==='99'&&P.id==='99B'&&w[0]==='B'&&w[2]<120?skew99():win(g,w,P);
    function skew99(){g.save();g.translate(567.6,85.3);g.rotate(Math.atan2(70.1-85.3,621.3-567.6));win(g,['B',0,0,55.8,11.1,'t'],P);g.restore()}
    /* 6. 설비 */
    const box=(r,c,b)=>{sh(1.5,'rgba(40,30,22,.42)');rect(r,c);nosh();if(b){g.strokeStyle=b;g.lineWidth=.45;g.strokeRect(r[0]+.2,r[1]+.2,r[2]-.4,r[3]-.4)}};
    for(const r of P.shoe) box(r,r[r.length-1]);
    for(const r of P.pan) box(r,r[r.length-1]);
    g.strokeStyle=cls===84?'#6d6662':'#6e7072'; g.lineWidth=.9; g.beginPath(); for(const l of P.pl){g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3])} g.stroke();
    if(P.counter.length){ // 조리대는 이어진 한 덩어리
      const c=P.counter[0][P.counter[0].length-1]; g.beginPath(); for(const r of P.counter)g.rect(r[0]-.15,r[1]-.15,r[2]+.3,r[3]+.3);
      sh(1.6,'rgba(40,30,22,.5)'); g.fillStyle=c; g.fill('nonzero'); nosh(); g.fillStyle=cls===84?speckP(c):speckP(c,lum(c)<.5); if(cls!==84)g.globalAlpha=.45; g.fill('nonzero'); g.globalAlpha=1;
    }
    if(P.isl) for(const r of P.isl){box(r,r[r.length-1]);g.globalAlpha=.5;g.fillStyle=speckP(r[r.length-1],1);g.fillRect(r[0],r[1],r[2],r[3]);g.globalAlpha=1}
    if(P.sinkv){const v=P.sinkv,c=v[8];g.fillStyle=speckP(c);g.fillRect(v[0],v[1],v[2],v[3]);g.fillStyle='rgba(40,34,30,.35)';g.fillRect(v[0],v[1]+v[3]-.6,v[2],1.1);
      sh(1.2,'rgba(0,0,0,.35)');rect([v[4],v[5],v[6],v[7]],'#fdfdfd');nosh();const x=v[4]+3,y=v[5]+7,w=v[6]-6,h=v[7]-9.6;const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#e3e4e7');q.addColorStop(.5,'#fbfbfc');rr(g,x,y,w,h,.8);g.fillStyle=q;g.fill();g.strokeStyle='#b7b8bd';g.lineWidth=.7;g.stroke();dot(v[4]+v[6]/2,y+h*.35,.9,'#9b9ca0');rect([v[4]+v[6]/2-1,v[5]+2.4,2,4.6],'#c9cacd')}
    for(const r of P.sink) sink(r);
    for(const r of P.cook||[]) cook(r,P.hood[0]);
    for(const r of P.upper) box(r,r[r.length-1]);
    { // 윗장끼리 이어진 곳의 그늘 지우기
      g.beginPath(); for(const r of P.upper)g.rect(r[0]+.2,r[1]+.2,r[2]-.4,r[3]-.4); g.fillStyle=P.upper[0][P.upper[0].length-1]; g.fill('nonzero'); }
    if(o.fix&&o.fix.tall) for(const r of P.tall){box(r,r[r.length-1]);if(cls===99){g.fillStyle='rgba(40,38,36,.75)';g.fillRect(r[0],r[1]+2.2,r[2],.7);g.fillRect(r[0],r[1]+r[3]-2.9,r[2],.7)}}
    function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
    function local(r,side,fn){ // 벽에 붙은 쪽이 항상 오른쪽이 되게 돌려서 그린다
      g.save(); const [x,y,w,h]=r; if(side==='r'){g.translate(x,y);fn(w,h)} else if(side==='l'){g.translate(x+w,y);g.scale(-1,1);fn(w,h)} else if(side==='u'){g.translate(x,y+h);g.rotate(-Math.PI/2);fn(h,w)} else {g.translate(x+w,y);g.rotate(Math.PI/2);fn(h,w)} g.restore() }
    function sink(r){
      const v=r[3]>r[2]; g.save(); if(v){g.translate(r[0],r[1]+r[3]);g.rotate(-Math.PI/2)}else g.translate(r[0],r[1]); const w=v?r[3]:r[2],h=v?r[2]:r[3];
      sh(1.4,'rgba(50,50,70,.5)'); rr(g,-.6,-.6,w+1.2,h+1.2,1); g.fillStyle='#b4b7c6'; g.fill(); nosh();
      for(const [a,b] of [[0,0],[w,0],[0,h],[w,h]]){g.fillStyle='#8f93a5';g.fillRect(a-1.1,b-1.1,2.2,2.2)}
      const q=g.createLinearGradient(0,0,w,h); q.addColorStop(0,'#f3f5f8'); q.addColorStop(.45,'#ffffff'); q.addColorStop(1,'#e4e8ef');
      g.fillStyle='#3d4150'; g.fillRect(2.4,1.2,w-4.8,h-2.6); g.fillStyle=q; g.fillRect(3.6,2.3,w-7.2,h-4.7);
      const cx=w*.5,cy=h*.45; dot(cx,cy,3,'#d9dce2'); dot(cx,cy,2.1,'#8d9098'); dot(cx,cy,1.3,'#f4f5f7');
      g.strokeStyle='#c3c6cd'; g.lineWidth=1.5; g.lineCap='round'; g.beginPath(); g.moveTo(w*.86,-3.4); g.lineTo(w*.75,4.5); g.stroke(); g.lineCap='butt'; g.restore();
    }
    function cook(r,hd){
      const side=hd[4], [hx,hy,hw,hh]=hd, V=side==='r'||side==='l'; g.save();
      // 가스쿡탑 앞부분 + 후드
      const gr=(a,b,c,d,s)=>{const q=g.createLinearGradient(a,b,c,d);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q};
      sh(1.2,'rgba(30,30,40,.4)');
      if(V){ rr(g,r[0],r[1]+1,12,r[3]-1.6,.6); g.fillStyle=gr(r[0],0,r[0]+12,0,['#7d8186','#a5a9ad','#8d9196']); g.fill(); nosh();
        g.strokeStyle='rgba(35,36,40,.75)'; g.lineWidth=.8; g.setLineDash([2.2,1.4]); g.beginPath(); g.moveTo(r[0]+7.6,r[1]+2.5); g.lineTo(r[0]+7.6,r[1]+r[3]-2.5); g.stroke(); g.setLineDash([]);
        g.fillStyle=gr(0,hy,0,hy+hh,['#85898f','#b9bec6','#aeb6c2','#dfe3ea']); g.fillRect(hx-.4,hy,hw,hh); }
      else { rr(g,r[0]+1,r[1]+16,r[2]-2,r[3]-16.5,.6); g.fillStyle=gr(0,r[1]+16,0,r[1]+r[3],['#a5a9ad','#85898e']); g.fill(); nosh();
        g.strokeStyle='rgba(35,36,40,.6)'; g.lineWidth=.8; g.setLineDash([2.2,1.4]); g.beginPath(); g.moveTo(r[0]+3,hy+hh+1.4); g.lineTo(r[0]+r[2]-3,hy+hh+1.4); g.stroke(); g.setLineDash([]);
        g.fillStyle=gr(hx,0,hx+hw,0,['#85898f','#b9bec6','#aeb6c2','#dfe3ea']); g.fillRect(hx,hy,hw,hh+.4); }
      g.restore();
    }
    /* 욕실 */
    for(const r of P.ledge) {rect(r,r[r.length-1]); g.fillStyle='rgba(255,255,255,.10)'; r[3]>r[2]?g.fillRect(r[0]+r[2]*.3,r[1],r[2]*.3,r[3]):g.fillRect(r[0],r[1]+r[3]*.3,r[2],r[3]*.3)}
    P.ledge.forEach((r,i)=>{ // 선반 앞 흰 선
      const s=(P.basin[i]||P.basin[0]||[])[4]||P.wc[i][4]; const b=(i===P.ledge.length-1&&cls===99)?'r':(P.wc[i]||P.wc[0])[4];
      g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=.8; g.beginPath(); if(b==='r'){g.moveTo(r[0]-.3,r[1]+2);g.lineTo(r[0]-.3,r[1]+r[3]-1)}else if(b==='l'){g.moveTo(r[0]+r[2]+.3,r[1]+2);g.lineTo(r[0]+r[2]+.3,r[1]+r[3]-1)}else{g.moveTo(r[0]+1,r[1]+r[3]+.3);g.lineTo(r[0]+r[2]-1,r[1]+r[3]+.3)} g.stroke(); });
    for(const r of P.tub) tub(r,P.wc.find(a=>true));
    function tub(r){
      const horiz=r[2]>r[3], c=P.wc.map(a=>a), sd=horiz?((P.basin.concat(P.wc)).find(a=>Math.abs(a[0]+a[2]/2-(r[0]+r[2]/2))<r[2]/2+4)||[0,0,0,0,'r'])[4]:'u';
      local(r,sd,(w,h)=>{ sh(1.4,'rgba(0,0,0,.4)'); g.fillStyle='#fbfbfb'; g.fillRect(.5,.5,w-1,h-1); nosh(); g.strokeStyle='#c8c9cb'; g.lineWidth=.6; g.strokeRect(1,1,w-2,h-2);
        const q=g.createLinearGradient(7,6,w-6,h-6); q.addColorStop(0,'#aeb0b3'); q.addColorStop(.12,'#d3d5d7'); q.addColorStop(.26,'#f1f1f2'); q.addColorStop(.5,'#ffffff'); q.addColorStop(1,'#f0f0f1');
        rr(g,7,5.5,w-14,h-12,[2,5,5,2]); g.fillStyle=q; g.fill(); g.strokeStyle='#a9abae'; g.lineWidth=.9; g.stroke();
        rr(g,10.5,8.5,w-22,h-18,[2,4,4,2]); g.strokeStyle='rgba(170,172,176,.45)'; g.lineWidth=.6; g.stroke();
        dot(w-13,h*.48,1.7,'#b1b3b6'); dot(w-13,h*.48,.8,'#77797c');
        g.fillStyle='rgba(120,122,125,.6)'; for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.fillRect(w-3.5-i*2.6,2.4+j*2.6,.9,.9); });
    }
    for(const r of P.basin) local(r,r[4],(w,h)=>{
      sh(1.3,'rgba(30,26,24,.45)'); rr(g,0,0,w,h,[8.5,1,1,8.5]); g.fillStyle='#fdfdfd'; g.fill(); nosh();
      const q=g.createRadialGradient(w*.42,h/2,1,w*.42,h/2,h*.52); q.addColorStop(0,'#fafafa'); q.addColorStop(.65,'#dcdde0'); q.addColorStop(1,'#cbccd0');
      rr(g,2.6,2.9,w-9.5,h-5.8,[6,4,4,6]); g.fillStyle=q; g.fill(); g.strokeStyle='rgba(180,181,186,.8)'; g.lineWidth=.5; g.stroke();
      dot(w*.42,h/2,1.3,'#808286'); g.fillStyle='#b5b7bb'; g.fillRect(w-9.6,h/2-1,7,2); });
    for(const r of P.wc) local(r,r[4],(w,h)=>{
      sh(1.3,'rgba(30,26,24,.45)'); g.beginPath(); g.moveTo(w,0); g.lineTo(w*.62,0); g.bezierCurveTo(w*.22,0,0,h*.2,0,h/2); g.bezierCurveTo(0,h*.8,w*.22,h,w*.62,h); g.lineTo(w,h); g.closePath(); g.fillStyle='#fff'; g.fill(); nosh();
      g.fillStyle='#dfe2e4'; g.fillRect(w-5.2,1.2,2.6,h-2.4); g.fillStyle='#eef0f1'; g.fillRect(w-2.6,.6,2.4,h-1.2); });
    if(P.shower){ // 샤워기: 선반, 머리, 반쯤 열린 유리문
      const s=P.shower[0], side=s[4], z=P.bath.find(b=>s[0]>=b[0]-3&&s[0]<=b[0]+b[2]+3&&s[1]>=b[1]-3&&s[1]<=b[1]+b[3]+3), gl=P.glass[0], dn=s[1]>gl[1], dirx=side==='r'?-1:1, up=side==='l';
      const cy=up?s[1]+8.5:s[1]+22.8, bx=side==='r'?s[0]:s[0]+s[2], hx=bx+dirx*15;
      const hgx=side==='r'?gl[0]+5.5:gl[0]+gl[2]-5.5, sg=dn?1:-1;
      g.strokeStyle='rgba(58,54,52,.62)'; g.lineWidth=2; g.beginPath(); g.moveTo(hgx,gl[1]+sg*.5+.5); g.lineTo(hgx-dirx*23,gl[1]+sg*13); g.stroke();
      g.strokeStyle='rgba(190,188,186,.5)'; g.lineWidth=.8; g.stroke();
      g.strokeStyle='#b8b7b7'; g.lineWidth=1.6; g.beginPath(); g.moveTo(bx,cy); g.lineTo(hx,cy); g.stroke();
      sh(1.3,'rgba(0,0,0,.45)'); dot(hx,cy,5.5,'#b9b9bd'); nosh(); g.strokeStyle='#8f8f94'; g.lineWidth=.6; g.beginPath(); g.arc(hx,cy,5.3,0,7); g.stroke();
      sh(1.2,'rgba(0,0,0,.4)'); rr(g,s[0]+(side==='r'?-.4:.4),s[1],6.2,s[3],.8); g.fillStyle='#fcfcfc'; g.fill(); nosh(); g.fillStyle='#f0f0f0'; side==='r'?g.fillRect(s[0]+5.8,s[1]+4,2.4,s[3]-12):g.fillRect(s[0]-1.6+.4,s[1]+8,2,s[3]-12);
      g.fillStyle='#55565a'; g.fillRect(s[0]+1.4+(side==='r'?-.4:.4),up?s[1]+s[3]-3.2:s[1]+1.5,3.6,1.5); g.fillStyle='#a9aaae'; g.fillRect(s[0]+1.6,cy-1.6,3.4,3.2);
      // 수건걸이
      const tx=side==='r'?gl[0]+1.4:gl[0]+gl[2]-1.4, t0=cls===99?gl[1]-79:gl[1]+4, t1=t0+31; g.strokeStyle='rgba(240,240,240,.85)'; g.lineWidth=.8; g.beginPath(); g.moveTo(tx-dirx*-1.6*-1,t0); g.lineTo(tx+dirx*-1.6*-1,t0); g.stroke();
      g.beginPath(); const tt=tx+(side==='r'?1.7:-1.7); g.moveTo(tt,t0); g.lineTo(tt,t1); g.stroke(); dot(tt-(side==='r'?.8:-.8),t0,1.1,'#ececec'); dot(tt-(side==='r'?.8:-.8),t1,1.1,'#ececec');
    }
    /* 실외기, 보일러 */
    for(const r of P.ac){ sh(2,'rgba(40,40,44,.5)'); rect(r,r[r.length-1]); nosh();
      const room=P.bal.filter(b=>r[0]>=b[0]-2&&r[0]<b[0]+b[2])[0]&&P.bal.filter(b=>r[0]>=b[0]-2&&r[0]+r[2]<=b[0]+b[2]+2&&r[1]>=b[1]-3).pop(); if(room){const right=r[0]+r[2]/2<room[0]+room[2]/2, a=right?r[0]+r[2]+7.5:room[0]+3, b=right?room[0]+room[2]-3:r[0]-7.5; g.strokeStyle='rgba(95,88,84,.55)'; g.lineWidth=.75; g.setLineDash([1.3,1.5]); g.strokeRect(a,r[1]+.6,b-a,r[3]-1.2); g.setLineDash([])} }
    if(!o.fix||o.fix.boiler) for(const r of P.boiler){ sh(1,'rgba(40,34,30,.35)'); if(cls===84){rr(g,r[0],r[1],r[2],r[3],[0,4,4,0]);g.fillStyle=r[r.length-1];g.fill();nosh();g.strokeStyle='rgba(120,108,98,.35)';g.lineWidth=.5;for(let i=1;i<4;i++){g.beginPath();g.moveTo(r[0]+r[2]*i/4,r[1]+2);g.lineTo(r[0]+r[2]*i/4,r[1]+r[3]-2);g.stroke()}} else {rect(r,r[r.length-1]);nosh();g.strokeStyle='rgba(120,122,122,.55)';g.lineWidth=.7;g.strokeRect(r[0],r[1],r[2],r[3])} }

    if(o.fix&&o.fix.closet&&P.closet){ // 붙박이장: 뒤가 벽에 닿고 앞은 여닫이문
      const [x,y,w,h,s]=P.closet, L=s==='r'?h:w, D=s==='r'?w:h; g.save(); s==='r'?g.transform(0,1,-1,0,x+w,y):g.translate(x,y);
      sh(2.2,'rgba(45,34,26,.5)'); g.fillStyle=cls===66?'#e9e1d4':'#f0ebe2'; g.fillRect(0,0,L,D); nosh(); g.fillStyle='rgba(120,98,76,.10)'; g.fillRect(1.6,1.6,L-3.2,D-5.6);
      g.strokeStyle='rgba(110,92,76,.6)'; g.lineWidth=.9; g.beginPath(); g.moveTo(3,D*.44); g.lineTo(L-3,D*.44); g.stroke();
      const q=rnd(11); for(let a=5;a<L-4;a+=3.1+q()*2.4){ if(Math.abs(a-L/3)<2.4||Math.abs(a-L*2/3)<2.4)continue; g.strokeStyle=['#9fb0bd','#c8b596','#8d9a89','#b9886e','#7d8894'][q()*5|0]; g.globalAlpha=.55; g.lineWidth=1.3; const t=(q()-.5)*2.4; g.beginPath(); g.moveTo(a-t,D*.16); g.lineTo(a+t,D*.72); g.stroke(); } g.globalAlpha=1;
      g.strokeStyle='#8b7a68'; g.lineWidth=.8; g.strokeRect(.4,.4,L-.8,D-.8); for(const k of [1/3,2/3]){g.beginPath();g.moveTo(L*k,.8);g.lineTo(L*k,D-3.4);g.stroke()}
      g.fillStyle='#d9cdbb'; g.fillRect(.4,D-3.4,L-.8,3); g.strokeRect(.4,D-3.4,L-.8,3); for(const k of [1/3,2/3]){g.beginPath();g.moveTo(L*k,D-3.4);g.lineTo(L*k,D-.4);g.stroke()} g.restore(); }

    /* 7. 문틀·문지방 */
    for(const d of P.door) frame(d);
    function frame(d){
      const [hx,hy,ex,ey,w,kd,cx,cy,t0,t1]=d, b0=d[11], f1=d[12]; if(kd==='e'||t0==null)return; const v=cx===0; // v: 세로 벽에 난 문
      const T=t1-t0, A=(a,b,c,e,col)=>{g.fillStyle=col; v?g.fillRect(hx+t0+c,cy>0?hy+a:hy-b,e-c,b-a):g.fillRect(cx>0?hx+a:hx-b,hy+t0+c,b-a,e-c)}, lo=-b0-.4, hi=f1+.8;
      if(kd==='g'){ const nr=v?ex<hx:ey<hy;
        if(T>9){ const f=nr?0:T-3.2, s=nr?1:-1; // 다용도실 쪽 흰 문틀
          if(cls===99){A(lo,hi,T-3.4,T,'#4b4947');A(lo,hi,T,T+4.8,'#fbfbfb');return} else {A(lo,hi,nr?3:T-9,nr?9:T-3,'rgba(120,112,106,.22)'); A(lo,lo+1.6,0,T,'rgba(245,244,242,.8)'); A(hi-1.6,hi,0,T,'rgba(245,244,242,.8)')}
          A(lo,hi,f,f+3.2,'#fbfbfb'); A(lo,hi,nr?3.2:T-3.7,nr?3.7:T-3.2,'rgba(90,86,82,.4)'); }
        else { A(lo,hi,0,T,'#77777a'); A(lo,lo+1.8,-.5,T+.5,'#f4f4f4'); A(hi-1.8,hi,-.5,T+.5,'#f4f4f4'); } return }
      const c=cls===99?'#8b847b':cls===66?'#f3f2f0':'#d6d0cb'; A(lo,lo+1.7,-.4,T+.4,c); A(hi-1.9,hi,-.4,T+.4,c);
    }

    /* 8. 벽, 덕트 */
    g.fillStyle=o.wall||'#050403'; wallPath(); g.fill('evenodd'); wallX();
    for(const r of P.duct){g.fillStyle=r[r.length-1];g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='rgba(20,20,22,.4)';g.lineWidth=.6;g.strokeRect(r[0],r[1],r[2],r[3])}
    /* 현관문 */
    { const e=P.ent, v=e[3]>e[2], d=P.door.find(a=>a[5]==='e'), jc=cls===66?'#ecebe8':cls===84?'#b7b3ae':'#5f5954', hc=P.hall[0][P.hall[0].length-1];
      if(v){ g.fillStyle=jc; g.fillRect(e[0]-3,e[1]-.2,e[2]-3,2.4); g.fillRect(e[0]-3,e[1]+e[3]-2.2,e[2]-3,2.4); g.fillStyle=P.entc; g.fillRect(e[0]+e[2]-6.4,e[1],6.4,e[3]); }
      else { g.fillStyle=jc; g.fillRect(e[0]-.2,e[1]+6,2.4,e[3]-5); g.fillRect(e[0]+e[2]-2.2,e[1]+6,2.4,e[3]-5); g.fillStyle=P.entc; g.fillRect(e[0],e[1],e[2],6.4); }
      const [hx,hy,ex,ey]=d, L=Math.hypot(ex-hx,ey-hy), a=Math.atan2(ey-hy,ex-hx); g.save(); g.translate(hx,hy); g.rotate(a); g.fillStyle='#403735'; g.fillRect(0,-1.1,L-1,2.2); g.fillStyle='#8a7f7a'; g.fillRect(2,-.25,L-10,.5); g.fillStyle='#2b2422'; rr(g,L-8,-2.9,5.6,5.8,1.4); g.fill(); g.fillRect(L-2,-1.2,2,2.4); g.restore(); }
    /* 9. 가변형 벽체 */
    if(o.vars!==false&&P.var.length){ const vp=()=>{g.beginPath();for(const q of P.vp){q.forEach((c,i)=>i?g.lineTo(c[0],c[1]):g.moveTo(c[0],c[1]));g.closePath()}};
      vp(); sh(1.5,'rgba(60,50,46,.4)'); g.fillStyle='#a8a7a7'; g.fill('evenodd'); nosh();
      g.save(); vp(); g.clip('evenodd'); g.strokeStyle='#c4242e'; g.lineWidth=3.4; g.setLineDash([6.6,5.2]); g.lineDashOffset=3.3; for(const q of P.vp){q.forEach((c,i)=>{const n=q[(i+1)%q.length];g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(n[0],n[1]);g.stroke()})} g.restore(); }
    /* 10. 방문 */
    for(const d of P.door){ const [hx,hy,ex,ey,w,kd]=d; if(kd==='e')continue; const c=d[10], L=Math.hypot(ex-hx,ey-hy), a=Math.atan2(ey-hy,ex-hx), bath=L<46&&kd==='i'&&P.bath.some(b=>ex>b[0]&&ex<b[0]+b[2]&&ey>b[1]&&ey<b[1]+b[3]);
      g.save(); g.translate(hx,hy); g.rotate(a);
      if(!bath){g.fillStyle=cls===99?'rgba(70,66,62,.72)':'rgba(120,113,107,.72)';g.beginPath();g.moveTo(L-7.5,-3.4);g.lineTo(L+.6,-2.8);g.lineTo(L+1.6,1);g.lineTo(L-2,4);g.lineTo(L-7,3.2);g.closePath();g.fill()}
      sh(1.2,'rgba(40,34,30,.5)'); g.fillStyle=c; g.fillRect(0,-1.35,L,2.7); nosh(); g.strokeStyle=lum(c)>.7?'rgba(110,106,102,.65)':'rgba(40,36,33,.45)'; g.lineWidth=.45; g.strokeRect(0,-1.35,L,2.7);
      if(kd==='g'){g.fillStyle='rgba(255,255,255,.75)';g.fillRect(.6,-.5,L-1.2,1)} g.restore(); }
    /* 11. 홈페이지 옵션 번호 */
    if(o.nums) for(const [x,y,n] of P.gl){ g.fillStyle='#1b1718'; g.beginPath(); g.arc(x,y,11,0,7); g.fill(); g.save(); g.translate(x,y); g.rotate(-(o.rot||0)); if(o.flip)g.scale(-1,1); g.fillStyle='#fff'; g.font=`700 ${n>9?14:17}px Helvetica,Arial,sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(n,n>9?-.4:0,1); g.restore(); }
    g.restore();
  }
  function veins(g,r,c,n,seed){
    const q=rnd((seed||3)*17|0); g.save(); g.strokeStyle=c; g.lineCap='round';
    for(let i=0;i<n;i++){let x=r[0]+q()*r[2],y=r[1]+q()*r[3],a=.35+q()*.5; g.lineWidth=.35+q()*.6; g.beginPath(); g.moveTo(x,y); for(let s=0;s<9;s++){a+=(q()-.5)*.5;const u=x,v=y;x+=Math.cos(a)*(2+q()*4);y+=Math.sin(a)*(2+q()*4);g.quadraticCurveTo(u,v,(u+x)/2,(v+y)/2)} g.stroke()} g.restore();
  }
  /* 창: 바깥 턱 + 겹치는 창짝. 창마다 가로 방향·바깥이 위인 모양으로 돌려 그린다 */
  function win(g,w,P){
    const [kd,x,y,ww,h,out]=w; g.save();
    let L,D; if(ww>=h){L=ww;D=h; if(out==='b'){g.translate(x,y+h);g.scale(1,-1)}else g.translate(x,y)} else {L=h;D=ww; if(out==='l'){g.translate(x,y+h);g.rotate(-Math.PI/2)}else{g.translate(x+ww,y);g.rotate(Math.PI/2)}}
    const bot=out==='b'||out==='r';
    if(kd==='V'){ const q=g.createLinearGradient(0,0,0,D); g.fillStyle='#e4e5e6'; g.fillRect(0,0,L,D*.5); g.fillStyle='#5f6265'; g.fillRect(0,D*.5,L,D*.5+.6); g.fillStyle='rgba(255,255,255,.18)'; for(let i=1;i<3;i++)g.fillRect(0,D*.5+D*.5*i/3,L,.4); g.restore(); return }
    const small=D<17, band=kd==='D'?0:small?D*.4:D*.335, z=D-band;
    if(band){ if(bot){g.shadowColor='rgba(40,42,46,.75)';g.shadowBlur=0;g.fillStyle='#6f7276';g.fillRect(-1,-2,L+2,2.4)} const q=g.createLinearGradient(0,0,0,band); if(small&&bot){q.addColorStop(0,'#94999d');q.addColorStop(1,'#c5c9cc')}else{q.addColorStop(0,'#d5d8da');q.addColorStop(1,'#e6e8ea')} g.fillStyle=q; g.fillRect(0,0,L,band); g.fillStyle='#8f9499'; g.fillRect(0,band-.5,L,.7) }
    g.fillStyle='#eff1f2'; g.fillRect(0,band,L,z); g.fillStyle='#fcfcfc'; g.fillRect(0,band,3,z); g.fillRect(L-3,band,3,z);
    const cut=kd==='L'?(P.fam==='66'?[0,.625,1]:P.fam==='99'?[0,.235,.742,1]:[0,.27,.725,1]):[0,.5,1];
    for(let i=0;i<cut.length-1;i++){ const a=i?cut[i]*L+1.2:3,b=i<cut.length-2?cut[i+1]*L-1.2:L-3, far=(i%2)^(bot&&P.fam!=='66'?1:0), o1=far?.34:.2, o2=far?.81:.665;
      const y1=band+z*(small&&kd!=='D'?(far?.5:.28):kd==='D'?(i%2?.25:.42):o1), y2=band+z*(small&&kd!=='D'?1.2:kd==='D'?(i%2?.65:.83):o2);
      g.fillStyle='#d9dde1'; g.fillRect(a,Math.min(y1,D),b-a,Math.min(y2,D-1)-y1); g.fillStyle='#8a9096'; g.fillRect(a,y1-.5,b-a,1); if(y2<D-1)g.fillRect(a,y2-.5,b-a,1);
      if(i){g.fillStyle='#fdfdfd';g.fillRect(cut[i]*L-1.4,band+z*.08,2.8,z*.86);g.fillStyle='#c3c7ca';g.fillRect(cut[i]*L-.2,band+z*.3,.4,z*.4)} }
    g.fillStyle='rgba(120,124,128,.7)'; g.fillRect(0,D-.6,L,.6); g.restore();
  }
  /* 바닥재 견본 (고르는 단추용). 1픽셀 = 17.8mm 를 z배로 */
  function swatch(g,w,h,id,z,base){
    const f=FINISH[id]||FINISH.orig,c=f.c||base||'#cdb79b'; g.save(); g.scale(z,z); w/=z; h/=z;
    if(f.k==='wood')g.fillStyle=fillPat(g,z,tile('w'+c,240,120,4,(a,x,y,r)=>wood(a,x,y,r,c)));
    else if(f.k==='herring')g.fillStyle=fillPat(g,z,tile('h'+c,40,40,4,(a,x,y,r)=>herring(a,x,y,r,c)));
    else g.fillStyle=f.k==='tile'?fillPat(g,z,tile('sp'+c,40,40,4,(a,x,y,r)=>speck(a,x,y,r,c))):c;
    g.fillRect(0,0,w,h); if(f.k==='tile'||f.k==='marble'){if(f.k==='marble')veins(g,[0,0,w,h],'rgba(150,146,140,.4)',9); lines(g,[w*.55],[h*.5],[0,0,w,h],.4,'rgba(120,112,100,.5)')} g.restore();
  }
  return {draw,FINISH,swatch};
})();
