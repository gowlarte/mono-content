/* Layouts da MONO desenhados em canvas, a partir das artes de DESIGN/SOCIAL MEDIA e DESIGN/INSTAGRAM. */
(function(){
const TEMAS={
  bronze:{nome:'Bronze',bg:'#805B33',tit:'#FFF2E4',txt:'#FFF2E4',logo:'#C6B6A7',forma:'#C6B6A7'},
  bege:{nome:'Bege',bg:'#C6B6A7',tit:'#805B33',txt:'#6B4A27',logo:'#805B33',forma:'#805B33'},
  creme:{nome:'Creme',bg:'#FFF2E4',tit:'#805B33',txt:'#805B33',logo:'#C6B6A7',forma:'#C6B6A7'},
  pessego:{nome:'Pêssego',bg:'#FFD7AB',tit:'#805B33',txt:'#805B33',logo:'#805B33',forma:'#805B33'},
  preto:{nome:'Preto',bg:'#0C0B09',tit:'#FFF2E4',txt:'#FFF2E4',logo:'#C6B6A7',forma:'#C6B6A7'}};
/* campos: quais controles o estúdio mostra para cada layout */
const LAYOUTS={
  foto:{nome:'Foto cheia',campos:['foto','titulo','texto','seta']},
  moldura:{nome:'Foto com moldura',campos:['foto','texto','seta']},
  painel:{nome:'Painel e foto',campos:['foto','titulo','texto']},
  cor:{nome:'Cor do produto',campos:['foto','cor','perfil','titulo']},
  faixas:{nome:'Faixas de textura',campos:['cor','titulo','texto','seta']},
  pergunta:{nome:'Pergunta',campos:['titulo','texto','glifos','seta']},
  texto:{nome:'Título e texto',campos:['titulo','texto','seta']},
  capa:{nome:'Capa com amostras',campos:['cor','cor2','titulo','texto','seta']},
  duo:{nome:'Comparativo',campos:['foto','foto2','rotulos','glifos']},
  camadas:{nome:'Camadas do material',campos:['cor','titulo','seta']},
  tabela:{nome:'Ficha técnica',campos:['titulo','texto']},
  numero:{nome:'Número em destaque',campos:['titulo','numero','texto']},
  objeto:{nome:'Produto em destaque',campos:['objeto','titulo','texto']},
  lancamento:{nome:'Lançamento',campos:['objeto','titulo','texto'],nomes:{titulo:'Chamada',texto:'Nome do produto'}},
  paleta:{nome:'Paleta de cores',campos:['titulo','texto']},
  pedra:{nome:'Acabamento e selos',campos:['cor','titulo']},
  dobra:{nome:'Lâmina dobrada',campos:['cor','titulo']},
  textura:{nome:'Textura e foto',campos:['cor','foto']},
  cta:{nome:'Encerramento',campos:['titulo','texto']}};
const W=1080,CORES=['Carvalho','Freijó','Cedro','Castanheira','Nogueira'];
const F={nar:'RG Narrow',com:'RG Compact',spa:'RG Spatial',fin:'RG Spatial Fine',blk:'RG Spatial Black',tx:'NY Cond',bo:'NY Cond Bold',me:'NY Cond Medium',neg:'RG Bold',bit:'RG Spatial Black Italic'};

/* cores: Natureshell + Lith + as cadastradas em Referências */
let extras=[];
const corDe=n=>extras.find(c=>c.nome===n)||MONO_LITH[n]||MONO_CORES[n]||MONO_CORES.Nogueira;
const lista=linha=>(linha==='Lith'?Object.keys(MONO_LITH):CORES).concat(extras.filter(c=>c.linha===linha).map(c=>c.nome));
const ehLith=(s)=>s.tipo==='lith'||(LAYOUTS[s.layout]?.campos.includes('cor')&&corDe(s.cor).linha==='Lith');
const cache=new Map();
function img(src){
  if(!src)return Promise.resolve(null);
  if(!cache.has(src)){
    cache.set(src,new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{cache.delete(src);r(null)};i.src=src}));
    if(cache.size>70)cache.delete(cache.keys().next().value);
  }
  return cache.get(src);
}
const logoSrc=(n,c)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(MONO_LOGOS[n].svg.replace(/currentColor/g,c));
const ondas={};
async function onda(cor){
  if(ondas[cor])return ondas[cor];
  const i=await img(MONO_LOGOS.onda),c=document.createElement('canvas');c.width=i.width;c.height=i.height;
  const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle=cor;x.fillRect(0,0,c.width,c.height);
  return ondas[cor]=c;
}
let acharFoto=id=>MONO_FOTOS.find(f=>f.id===id);

function fonte(x,fam,s,tr){x.font=`${s}px "${fam}"`;x.letterSpacing=((tr||0)*s).toFixed(2)+'px'}
function quebrar(x,t,maxW){
  const out=[];
  for(const par of String(t||'').split('\n')){
    let l='';
    for(const p of par.split(/\s+/).filter(Boolean)){const n=l?l+' '+p:p;if(x.measureText(n).width>maxW&&l){out.push(l);l=p}else l=n}
    out.push(l);
  }
  return out;
}
/* reduz o corpo até caber na caixa */
function ajustar(x,t,fam,max,min,maxW,maxH,lh,tr){
  let s=max,ls;
  for(;;s-=2){
    fonte(x,fam,s,tr);ls=quebrar(x,t,maxW);
    const ok=ls.length*s*lh<=maxH&&ls.every(l=>x.measureText(l).width<=maxW);
    if(ok)return{s,ls,h:ls.length*s*lh};
    if(s<=min){x._excede=true;return{s,ls,h:ls.length*s*lh}}
  }
}
function titulo(x,t,o){
  if(!t)return{h:0,s:0,ls:[]};
  const r=ajustar(x,t,o.fam,o.max,o.min||40,o.w,o.hmax,o.lh||1.04,o.tr||0);
  x.fillStyle=o.cor;x.textBaseline='alphabetic';x.textAlign=o.al||'left';
  const y0=o.base?o.base-r.h:o.y;
  r.ls.forEach((l,i)=>x.fillText(l,o.x,y0+r.s*.82+i*r.s*(o.lh||1.04)));
  r.y0=y0;x.textAlign='left';x.letterSpacing='0px';return r;
}
/* texto corrido com **negrito** e listas "- item" */
function linhasRicas(x,t,s,w){
  const out=[];
  for(let par of String(t||'').split('\n')){
    const lista=/^\s*[-•]\s+/.test(par);if(lista)par=par.replace(/^\s*[-•]\s+/,'');
    const rec=lista?s*.82:0;let bold=false,l=[],lw=0,pri=true;
    const pedacos=par.split(/(\*\*)/);
    const fecha=()=>{out.push({l,lista:lista&&pri,rec,w:lw,fimPar:false});pri=false;l=[];lw=0};
    for(const p of pedacos){
      if(p==='**'){bold=!bold;continue}
      for(const pal of p.split(/(\s+)/)){
        if(!pal)continue;
        fonte(x,bold?F.bo:F.tx,s,bold?-.02:-.005);
        const esp=/^\s+$/.test(pal),tx=esp?' ':pal,m=x.measureText(tx).width;
        if(!esp&&lw+m>w-rec&&l.length)fecha();
        if(esp&&!l.length)continue;
        l.push({t:tx,b:bold,m});lw+=m;
      }
    }
    fecha();out[out.length-1].fimPar=true;
  }
  return out;
}
function corpo(x,t,o){
  if(!t)return{h:0};
  let s=o.s,ls,h;const lh=o.lh||1.18,min=o.min||30;
  for(;;s-=1){
    ls=linhasRicas(x,t,s,o.w);const gap=ls.some(l=>l.lista)?s*.42:0;
    h=ls.reduce((a,l,i)=>a+s*lh+(l.fimPar&&i<ls.length-1?gap:0),0);
    if(!o.hmax||h<=o.hmax)break;if(s<=min){x._excede=true;break}
  }
  const gap=ls.some(l=>l.lista)?s*.42:0;let y=o.base?o.base-h:o.y;
  x.textBaseline='alphabetic';
  ls.forEach((l,i)=>{
    let px=o.x+l.rec;if(o.al==='center')px=o.x-l.w/2;
    if(l.lista){x.fillStyle=o.cor;x.beginPath();x.arc(o.x+s*.2,y+s*.6,s*.14,0,7);x.fill()}
    for(const k of l.l){fonte(x,k.b?F.bo:F.tx,s,k.b?-.02:-.005);x.fillStyle=o.cor;x.fillText(k.t,px,y+s*.86);px+=k.m}
    y+=s*lh+(l.fimPar?gap:0);
  });
  x.letterSpacing='0px';return{h,s};
}
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function seta(x,px,py,cor,w){w=w||100;x.save();x.strokeStyle=cor;x.lineWidth=4.5;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(px-w,py);x.lineTo(px,py);x.moveTo(px-w*.36,py-w*.23);x.lineTo(px,py);x.lineTo(px-w*.36,py+w*.23);x.stroke();x.restore()}
/* logo e símbolo somem juntos; a assinatura da linha tem controle próprio */
const temLogo=s=>s.logo??s.layout!=='lancamento',temAss=s=>s.assina!==false;
const ASSINA=['foto','cor','faixas','pergunta','paleta','pedra'];
async function logo(x,n,cor,px,py,w,al){if(!x._logo)return 0;const l=MONO_LOGOS[n],h=w*l.h/l.w,i=await img(logoSrc(n,cor));if(al==='right')px-=w;if(al==='center')px-=w/2;if(i)x.drawImage(i,px,py,w,h);return h}
async function simbolo(x,cor,px,py,w,al){if(!x._logo)return 0;const c=await onda(cor),h=w*c.height/c.width;if(al==='center')px-=w/2;x.drawImage(c,px,py,w,h);return h}
function assinatura(x,s,cor,px,py,k,al){
  if(!temAss(s))return;k=k||1;x.fillStyle=cor;x.textAlign=al||'left';x.textBaseline='alphabetic';
  fonte(x,F.bo,32*k,-.03);x.fillText(ehLith(s)?'Lith':'Natureshell',px,py);
  fonte(x,F.tx,26*k,-.01);x.fillText(ehLith(s)?'Pedra Flexível':'Revestimento Vinílico',px,py+29*k);
  x.textAlign='left';x.letterSpacing='0px';
}
async function foto(x,s,a,b,w,h,r,segunda){
  const f=acharFoto(segunda?s.foto2:s.foto),i=f&&await img(f.src);
  x.save();rr(x,a,b,w,h,r||0);x.clip();
  if(!i){x.fillStyle='#b9a998';x.fillRect(a,b,w,h);fonte(x,F.tx,38);x.fillStyle='#6B4A27';x.textAlign='center';x.fillText('Escolha uma foto',a+w/2,b+h/2);x.restore();return}
  const z=(segunda?s.zoom2:s.zoom)||1,e=Math.max(w/i.width,h/i.height)*z,iw=i.width*e,ih=i.height*e;
  const fx=(segunda?s.px2:s.px)??.5,fy=(segunda?s.py2:s.py)??(f.tipo==='real'?.2:.5);
  x.drawImage(i,a-(iw-w)*fx,b-(ih-h)*fy,iw,ih);x.restore();
  (x._areas=x._areas||[]).push({a,b,w,h,segunda:!!segunda,sx:iw-w,sy:ih-h,fx,fy});
}
function ripas(x,px,py,w,h,cor,linha){const n=4,g=w*.09,l=(w-g*(n-1))/n;x.save();for(let i=0;i<n;i++){rr(x,px+i*(l+g),py,l,h,16);if(linha){x.strokeStyle=cor;x.lineWidth=2.2;x.stroke()}else{x.fillStyle=cor;x.fill()}}x.restore()}
function chapa(x,px,py,w,h,cor,bg,linha){x.save();rr(x,px,py,w,h,20);if(linha){x.strokeStyle=cor;x.lineWidth=2.2;x.stroke()}else{x.fillStyle=cor;x.fill()}x.strokeStyle=linha?cor:bg;x.lineWidth=2;for(let i=1;i<4;i++){x.beginPath();x.moveTo(px+w*i/4,py);x.lineTo(px+w*i/4,py+h);x.stroke()}x.restore()}

/* preenche uma forma com a textura da cor */
async function recorte(x,c,forma,a,b,w,h,deitada){
  const i=await img(c.textura);if(!i)return;x.save();x.beginPath();forma();x.clip();
  if(deitada&&i.height>i.width){const e=Math.max(w/i.height,h/i.width);x.translate(a+w/2,b+h/2);x.rotate(Math.PI/2);x.drawImage(i,-i.width*e/2,-i.height*e/2,i.width*e,i.height*e)}
  else{const e=Math.max(w/i.width,h/i.height);x.drawImage(i,a+(w-i.width*e)/2,b+(h-i.height*e)/2,i.width*e,i.height*e)}
  x.restore();
}
const selosCor={};
async function selo(x,k,cor,px,py,h){
  const id=k+cor;if(!selosCor[id]){const i=await img(MONO_SELOS[k]),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const y=c.getContext('2d');y.drawImage(i,0,0);y.globalCompositeOperation='source-in';y.fillStyle=cor;y.fillRect(0,0,c.width,c.height);selosCor[id]=c}
  const c=selosCor[id];x.drawImage(c,px,py,h*c.width/c.height,h);
}
const SELOS=[['fogo','Resistente','a fogo'],['instalacao','Fácil','instalação'],['tempo','Resistente','ao tempo'],['curvas','Adaptável','a curvas']];
/* caixa do produto sem contar a sombra, para centralizar pela peça */
const caixas=new Map();
function caixa(i){
  if(caixas.has(i.src))return caixas.get(i.src);
  const k=Math.min(1,240/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.width*k));c.height=Math.max(1,Math.round(i.height*k));
  const y=c.getContext('2d');y.drawImage(i,0,0,c.width,c.height);const d=y.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,e=-1,f=-1;
  for(let n=3,p=0;n<d.length;n+=4,p++)if(d[n]>200){const u=p%c.width,v=p/c.width|0;if(u<a)a=u;if(u>e)e=u;if(v<b)b=v;if(v>f)f=v}
  const r=e<0?{x:0,y:0,w:i.width,h:i.height}:{x:a/k,y:b/k,w:(e-a+1)/k,h:(f-b+1)/k};caixas.set(i.src,r);return r;
}
const CIRCULOS={bronze:'#805B33',bege:'#C6B6A7',creme:'#FFF2E4',pessego:'#FFD7AB',preto:'#0C0B09'};
function circulo(x,s,padrao,cy,r){if(s.circulo==='sem')return;x.fillStyle=CIRCULOS[s.circulo]||padrao;x.beginPath();x.arc(W/2,cy,r,0,7);x.fill()}
const srcProduto=o=>acharFoto(o)?.src||MONO_PRODUTOS[o]||corDe(String(o).split(':')[1])[String(o).split(':')[0]];
async function produto(x,s,cy,r){
  const o=s.objeto||'composicao',i=await img(srcProduto(o)||MONO_PRODUTOS.composicao);if(!i)return;
  const nova=o==='pilha-lith'||!!acharFoto(o),b=nova?caixa(i):{x:0,y:0,w:i.width,h:i.height};
  const e=(nova?Math.min(r*2.24/b.w,r*2.1/b.h,960/b.w):Math.min(r*2.244/i.height,900/i.width))*(s.escala||1),fx=s.ox??.5,fy=s.oy??.5;
  const px=W/2+(fx-.5)*W,py=cy+(fy-.5)*W;
  x.drawImage(i,px-(b.x+b.w/2)*e,py-(b.y+b.h/2)*e,i.width*e,i.height*e);
  (x._areas=x._areas||[]).push({a:px-b.w*e/2,b:py-b.h*e/2,w:b.w*e,h:b.h*e,livre:true,sx:W,sy:W,fx,fy});
}
const D={
async pedra(x,s,H,t,A){
  const c=corDe(s.cor||'Travertino'),lith=c.linha==='Lith';
  await logo(x,'primaria',t.bg==='#805B33'||t.bg==='#0C0B09'?'#FFF2E4':t.tit,70,A.t-10,410);
  if(temAss(s)){x.textAlign='right';x.textBaseline='alphabetic';fonte(x,F.tx,42,-.01);x.fillStyle=t.txt;x.fillText(lith?'Pedra Flexível':'Revestimento Vinílico',W-70,A.t+28);x.textAlign='left'}
  const y=A.t+(x._logo||temAss(s)?100:0),h=A.b-y-(lith?150:0);
  x.save();x.shadowColor='rgba(43,33,12,.45)';x.shadowBlur=26;x.shadowOffsetX=8;x.shadowOffsetY=12;x.fillStyle='#8d857c';x.fillRect(70,y,W-140,h);x.restore();
  await recorte(x,c,()=>x.rect(70,y,W-140,h),70,y,W-140,h,s.cor==='Travertino');
  const r=ajustar(x,(s.titulo||s.cor||'').toUpperCase(),F.nar,200,70,W-260,h*.5,1,.05);
  titulo(x,(s.titulo||s.cor||'').toUpperCase(),{x:W/2,y:y+(h-r.h)/2,w:W-260,hmax:r.h+2,fam:F.nar,max:r.s,min:r.s,lh:1,tr:.05,cor:'#805B33',al:'center'});
  if(lith)for(let i=0;i<4;i++){const px=76+i*240;await selo(x,SELOS[i][0],t.txt,px,A.b-82,82);fonte(x,F.me,31,0);x.fillStyle=t.txt;x.fillText(SELOS[i][1],px+96,A.b-48);x.fillText(SELOS[i][2],px+96,A.b-14)}
  x.letterSpacing='0px';
},
async dobra(x,s,H,t,A){
  const c=corDe(s.cor||'Travertino'),pe=A.b-225,k=Math.max((pe+6)/828,1.24),i=await img(c.dobra);
  if(i)x.drawImage(i,250-232*k,pe-(i.height-196)*k,i.width*k,i.height*k);
  else await recorte(x,c,()=>{x.moveTo(250,pe-216*k);x.lineTo(250+(pe-216*k)*.575,0);x.lineTo(W,0);x.lineTo(W,pe);x.lineTo(620,pe);x.closePath()},250,0,W-250,pe);
  await logo(x,'terciaria','#805B33',W-70,A.t-20,176,'right');
  if(c.linha==='Lith')for(let n=0;n<4;n++){const y=A.t-20+n*124;await selo(x,SELOS[n][0],t.txt,70,y,82);fonte(x,F.me,31,0);x.fillStyle=t.txt;x.textBaseline='alphabetic';x.fillText(SELOS[n][1],168,y+34);x.fillText(SELOS[n][2],168,y+68)}
  const tt=(s.titulo||(c.linha==='Lith'?'Pedra flexível':'Natureshell')).toUpperCase(),r=ajustar(x,tt,F.nar,186,70,W-150,190,1,.01),y0=A.b-r.h+14;
  titulo(x,tt,{x:68,y:y0,w:W-150,hmax:r.h+2,fam:F.nar,max:r.s,min:r.s,lh:1,tr:.01,cor:t.tit});
  fonte(x,F.com,50,0);const n=(s.cor||'').toUpperCase(),w=x.measureText(n).width;x.fillStyle=t.tit;x.fillRect(70,y0-70,w+32,62);x.fillStyle=t.bg;x.textBaseline='middle';x.fillText(n,86,y0-37);x.textBaseline='alphabetic';x.letterSpacing='0px';
},
async textura(x,s,H,t,A){
  await recorte(x,corDe(s.cor||'Travertino'),()=>x.rect(0,0,W,H),0,0,W,H);
  const l=620,y=(H-l)/2;x.save();x.shadowColor='rgba(43,33,12,.5)';x.shadowBlur=34;x.shadowOffsetX=8;x.shadowOffsetY=14;x.fillStyle='#777';x.fillRect((W-l)/2,y,l,l);x.restore();
  await foto(x,s,(W-l)/2,y,l,l,0);
},
async foto(x,s,H,t,A){
  await foto(x,s,0,0,W,H,0);
  const g=x.createLinearGradient(0,H*.42,0,H);g.addColorStop(0,'rgba(20,13,6,0)');g.addColorStop(.55,'rgba(20,13,6,.5)');g.addColorStop(1,'rgba(20,13,6,.86)');x.fillStyle=g;x.fillRect(0,H*.42,W,H*.58);
  const g2=x.createLinearGradient(0,0,0,A.t+150);g2.addColorStop(0,'rgba(20,13,6,.5)');g2.addColorStop(1,'rgba(20,13,6,0)');if(x._logo||temAss(s)){x.fillStyle=g2;x.fillRect(0,0,W,A.t+150)}
  await logo(x,'terciaria','#FFF2E4',90,A.t,170);assinatura(x,s,'#FFF2E4',W-90,A.t+26,1,'right');
  const c=corpo(x,s.texto,{x:90,base:A.b,w:s.seta?740:900,s:46,cor:'#FFF2E4',hmax:180});
  titulo(x,s.titulo,{x:88,base:A.b-c.h-(c.h?26:0),w:900,hmax:H*.34,fam:F.spa,max:104,lh:1.06,tr:-.02,cor:'#FFF2E4'});
  if(s.seta)seta(x,W-90,A.b-28,'#FFF2E4');
},
async moldura(x,s,H,t,A){
  const tem=!!s.texto,ph=A.b-A.t-(tem?150:0);
  await foto(x,s,94,A.t,892,ph,32);
  if(x._logo){x.save();rr(x,94,A.t,892,ph,32);x.clip();const g=x.createLinearGradient(0,A.t+ph-220,0,A.t+ph);g.addColorStop(0,'rgba(20,13,6,0)');g.addColorStop(1,'rgba(20,13,6,.5)');x.fillStyle=g;x.fillRect(94,A.t+ph-220,892,220);x.restore()}
  await logo(x,'terciaria','#FFFFFF',W/2,A.t+ph-112,128,'center');
  if(tem)corpo(x,s.texto,{x:96,y:A.t+ph+36,w:s.seta?730:888,s:44,cor:t.txt,hmax:120,min:32});
  if(s.seta)seta(x,986,tem?A.t+ph+82:A.b+44,t.forma===t.bg?t.tit:t.tit,92);
},
async painel(x,s,H,t,A){
  x.fillStyle=t.bg;x.fillRect(0,0,476,H);await foto(x,s,476,0,W-476,H,0);
  await logo(x,'terciaria',t.logo,86,A.t+40,220);
  const c=corpo(x,s.texto,{x:88,base:A.b,w:320,s:36,cor:t.txt,hmax:240});
  titulo(x,s.titulo,{x:88,base:A.b-c.h-(c.h?28:0),w:330,hmax:H*.45,fam:F.me,max:66,min:38,lh:1.16,tr:-.015,cor:t.tit});
},
async cor(x,s,H,t,A){
  x.fillStyle=t.bg;x.fillRect(683,0,W-683,H);await foto(x,s,0,0,683,H,0);
  const cx=896,cy=A.t+92,r=146;x.fillStyle=t.bg==='#805B33'?'#C6B6A7':'#805B33';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  const k=corDe(s.cor||'Nogueira'),i=await img(k[s.perfil==='liso'?'liso':'ripado']);
  if(!i)await recorte(x,k,()=>x.arc(cx,cy,r-12,0,7),cx-r,cy-r,r*2,r*2);
  if(i){const e=236/Math.max(i.width,i.height);x.drawImage(i,cx-i.width*e/2,cy-i.height*e/2,i.width*e,i.height*e)}
  const comp=A.b-150-(cy+r+60);fonte(x,F.com,100,-.02);const m=x.measureText(s.titulo||s.cor||'').width,tam=Math.min(172,100*comp/m);
  x.save();x.translate(886,A.b-130);x.rotate(-Math.PI/2);fonte(x,F.com,tam,-.02);x.fillStyle='#FFF2E4';x.textBaseline='alphabetic';x.fillText(s.titulo||s.cor||'',0,0);x.restore();x.letterSpacing='0px';
  assinatura(x,s,t.tit,778,A.b-22,1);
},
async faixas(x,s,H,t,A){
  await logo(x,'terciaria',t.logo,122,A.t+30,118);assinatura(x,s,t.logo,958,A.t+54,.92,'right');
  const tx=await img(corDe(s.cor||'Nogueira').textura),e=(A.b-A.t)/1130;let y=A.t+(x._logo||temAss(s)?122:20);
  [22,56,94,204].forEach((h,k)=>{h*=e;x.save();rr(x,124,y,832,h,7);x.clip();if(tx){const z=1.35;x.drawImage(tx,0,60+k*210,tx.width,Math.min(tx.height-60-k*210,tx.width*h/832),124,y,832,h)}x.restore();y+=h+26*e});
  const b=corpo(x,s.texto,{x:124,base:A.b-20,w:s.seta?560:832,s:40,cor:t.txt,hmax:150});
  const top=y+14,lim=A.b-20-b.h-36-top;
  const r=ajustar(x,s.titulo||s.cor,F.nar,330,90,838,lim,.98,-.02);
  titulo(x,s.titulo||s.cor,{x:118,y:top+(lim-r.h)/2+r.s*.04,w:838,hmax:lim+2,fam:F.nar,max:r.s,min:r.s,lh:.98,tr:-.02,cor:t.tit});
  if(s.seta)seta(x,938,A.b-56,t.logo);
},
async pergunta(x,s,H,t,A){
  await simbolo(x,t.logo,96,A.t+30,240);assinatura(x,s,t.logo,W-84,A.t+50,.92,'right');
  const mh=A.b-A.t-420,r=ajustar(x,s.titulo||'',F.fin,170,64,880,mh,1.12,-.03),y0=A.t+(x._logo||temAss(s)?210:110)+(mh-r.h)/2*.55;
  if(s.glifos){
    fonte(x,F.fin,r.s,-.03);const l0=x.measureText(r.ls[0]).width,n=r.ls.length-1;
    ripas(x,Math.min(96+l0-34,W-84-270),y0-r.s*.14,270,r.s*1.2,t.forma);
    chapa(x,44,y0+n*r.s*1.12-r.s*.1,430,r.s*1.2,t.forma,t.bg);
  }
  titulo(x,s.titulo,{x:92,y:y0,w:880,hmax:mh+2,fam:F.fin,max:r.s,min:r.s,lh:1.12,tr:-.03,cor:t.tit});
  corpo(x,s.texto,{x:96,base:A.b-40,w:640,s:42,cor:t.txt,hmax:170});if(s.seta)seta(x,W-84,A.b-70,t.logo);
},
async texto(x,s,H,t,A){
  await simbolo(x,t.logo,122,A.t+60,206);
  const y=A.t+(x._logo?190:60),r=titulo(x,s.titulo,{x:120,y,w:840,hmax:(A.b-A.t)*.36,fam:F.spa,max:92,min:48,lh:1.12,tr:-.02,cor:t.tit});
  corpo(x,s.texto,{x:122,y:y+r.h+50,w:790,s:50,cor:t.txt,lh:1.2,hmax:A.b-130-(y+r.h+50),min:34});
  if(s.seta)seta(x,960,A.b-50,t.logo);
},
async capa(x,s,H,t,A){
  const cy=A.t+118,ch=A.b-A.t-280,card=t.bg==='#805B33'?'#C6B6A7':'#805B33',ct=card==='#805B33'?'#FFF2E4':'#805B33';
  x.fillStyle=card;rr(x,80,cy,920,ch,30);x.fill();
  const p=async(c,bx,by,bw,bh,baixo)=>{const i=await img(corDe(c).placa);if(!i){await recorte(x,corDe(c),()=>x.rect(bx,by,bw,bh),bx,by,bw,bh);return}const e=bw/i.width;x.save();x.beginPath();x.rect(bx,by,bw+4,bh);x.clip();x.drawImage(i,bx,baixo?by+bh-i.height*e:by,bw,i.height*e);x.restore()};
  await p(s.cor2||'Nogueira',0,0,296,cy+255,true);
  const ph=H*.42;await p(s.cor||'Cedro',656,H-ph,404,ph,false);
  await logo(x,'terciaria',card==='#805B33'?'#C6B6A7':'#805B33',936,cy+68,184,'right');
  const r=titulo(x,s.titulo,{x:146,y:cy+300,w:790,hmax:(ch-300)*.46,fam:F.spa,max:112,min:50,lh:1.14,tr:-.03,cor:ct});
  const c=corpo(x,s.texto,{x:150,y:cy+300+r.h+26,w:480,s:40,cor:ct,hmax:210});
  if(s.seta)seta(x,254,Math.min(cy+ch-56,cy+300+r.h+c.h+110),ct);
},
async duo(x,s,H,t,A){
  const h=(A.b-A.t-36)/2,w=600;
  await foto(x,s,60,A.t,w,h,26);await foto(x,s,W-60-w,A.t+h+36,w,h,26,true);
  await logo(x,'terciaria',t.tit,W-60,A.t+6,118,'right');
  const rot=(tx,px,py,al)=>titulo(x,tx,{x:px,base:py,w:320,hmax:200,fam:F.nar,max:104,min:44,lh:1,tr:-.015,cor:t.tit,al});
  rot(s.rotulo1,60+w+34,A.t+h+4);rot(s.rotulo2,W-60-w-34,A.t+h*2+40,'right');
  if(s.glifos){ripas(x,60+w+34,A.t+h-300,200,170,t.tit,true);chapa(x,W-60-w-34-220,A.t+h*2+36-300,220,170,t.tit,t.bg,true)}
},
async camadas(x,s,H,t,A){
  await simbolo(x,t.logo,122,A.t+60,206);
  const ini=A.t+(x._logo?190:60),r=titulo(x,s.titulo,{x:120,y:ini,w:840,hmax:210,fam:F.spa,max:92,min:48,lh:1.12,tr:-.02,cor:t.tit});
  const tx=await img(corDe(s.cor||'Freijó').textura),y0=ini+r.h+70,disp=A.b-110-y0,pas=disp/4.35,nomes=['Proteção de verniz','Impressão digital','Primer especial','Base em PVC'],fill=['rgba(255,255,255,.42)',null,'#EFE7DD','#FFFFFF'];
  for(let k=3;k>=0;k--){
    const y=y0+k*pas,esp=k===3?34:9,hh=Math.min(170,pas*1.02),p=[[300,y],[600,y+hh*.42],[420,y+hh],[120,y+hh*.58]];
    const tr=d=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b+d):x.moveTo(a,b+d));x.closePath()};
    x.save();x.shadowColor='rgba(43,33,12,.22)';x.shadowBlur=26;x.shadowOffsetY=16;tr(esp);x.fillStyle=k===3?'#d9d2c8':'#b9a28a';x.fill();x.restore();
    if(k===3){x.fillStyle='#cfc7bb';x.beginPath();x.moveTo(p[3][0],p[3][1]);x.lineTo(p[2][0],p[2][1]);x.lineTo(p[2][0],p[2][1]+esp);x.lineTo(p[3][0],p[3][1]+esp);x.fill();x.fillStyle='#e6dfd5';x.beginPath();x.moveTo(p[2][0],p[2][1]);x.lineTo(p[1][0],p[1][1]);x.lineTo(p[1][0],p[1][1]+esp);x.lineTo(p[2][0],p[2][1]+esp);x.fill()}
    x.save();tr(0);
    if(k===1&&tx){x.clip();x.translate(p[3][0],p[3][1]-hh*.6);x.transform(1,.28,0,1,0,0);x.rotate(-.5);x.drawImage(tx,-260,-120,820,1100)}else{x.fillStyle=fill[k];x.fill();if(k===0){x.strokeStyle='#805B33';x.lineWidth=2;x.stroke()}}
    x.restore();
    const ly=y+hh*.42;x.strokeStyle=t.tit;x.lineWidth=2;x.beginPath();x.moveTo(606,ly);x.lineTo(676,ly);x.stroke();
    fonte(x,F.me,42,-.01);x.fillStyle=t.tit;x.textBaseline='middle';x.fillText(nomes[k],694,ly+2);x.textBaseline='alphabetic';x.letterSpacing='0px';
  }
  if(s.seta)seta(x,960,A.b-30,t.logo);
},
async tabela(x,s,H,t,A){
  await simbolo(x,t.logo,122,A.t+60,206);
  const ini=A.t+(x._logo?190:60),r=titulo(x,s.titulo,{x:120,y:ini,w:840,hmax:230,fam:F.spa,max:88,min:46,lh:1.12,tr:-.02,cor:t.tit});
  const ls=String(s.texto||'').split('\n').filter(l=>l.trim()),y0=ini+r.h+60,al=Math.min(128,(A.b-y0-20)/Math.max(ls.length,1));
  ls.forEach((l,i)=>{
    const m=l.indexOf(':'),a=m<0?l:l.slice(0,m),b=m<0?'':l.slice(m+1).trim(),y=y0+i*al;
    x.strokeStyle=t.logo;x.lineWidth=1.6;x.beginPath();x.moveTo(122,y);x.lineTo(958,y);x.stroke();
    x.textBaseline='middle';x.fillStyle=t.tit;let fs=Math.min(42,al*.42);fonte(x,F.bo,fs,-.02);x.fillText(a,122,y+al/2);const aw=x.measureText(a).width;
    let bs=fs;fonte(x,F.tx,bs,-.005);while(x.measureText(b).width>836-aw-30&&bs>24){bs--;fonte(x,F.tx,bs,-.005)}if(x.measureText(b).width>836-aw-30)x._excede=true;
    x.textAlign='right';x.fillText(b,958,y+al/2);x.textAlign='left';
  });x.textBaseline='alphabetic';x.letterSpacing='0px';
},
async numero(x,s,H,t,A){
  await simbolo(x,t.logo,W/2,A.t+110,240,'center');const m=(A.t+A.b)/2;
  titulo(x,s.titulo,{x:W/2,base:m-40,w:860,hmax:240,fam:F.nar,max:190,min:70,lh:1,tr:-.02,cor:t.tit,al:'center'});
  fonte(x,F.blk,100,.015);const n=s.numero||'',tam=Math.min(330,100*860/Math.max(x.measureText(n).width,1));fonte(x,F.blk,tam,.015);
  x.strokeStyle=t.tit;x.lineWidth=2.2;x.lineJoin='round';x.textAlign='center';x.strokeText(n,W/2,m-30+tam*.78);x.textAlign='left';x.letterSpacing='0px';
  corpo(x,s.texto,{x:W/2,y:m-30+tam*.78+80,w:760,s:50,cor:t.txt,al:'center',hmax:A.b-(m+50+tam*.78)});
},
async objeto(x,s,H,t,A){
  await logo(x,'primaria',t.tit,84,A.t+30,430);
    const r=ajustar(x,s.titulo||'',F.spa,66,36,900,(A.b-A.t)*.2,1.12,-.02);
  fonte(x,F.tx,42);const b=corpo(x,s.texto,{x:88,base:A.b-10,w:900,s:42,cor:t.txt,hmax:140});
  const ty=A.b-10-b.h-(b.h?22:0);titulo(x,s.titulo,{x:86,base:ty,w:900,hmax:r.h+2,fam:F.spa,max:r.s,min:r.s,lh:1.12,tr:-.02,cor:t.tit});
  const topo=A.t+(x._logo?130:10),bx=ty-r.h-50,cy=(topo+bx)/2,ra=Math.min((bx-topo)/2,400);
  circulo(x,s,t.bg==='#C6B6A7'?'#FFF2E4':'#C6B6A7',cy,ra*.9);
  await produto(x,s,cy,ra*.9);
},
async lancamento(x,s,H,t,A){
  const tt=(s.titulo||'').toUpperCase(),cy=(A.t+A.b)/2+(x._logo?-34:0),ra=H>1500?370:345;
  if(tt){
    fonte(x,F.bit,100,.005);const s0=Math.min(120,100*900/Math.max(x.measureText(tt).width,1));
    if(s0<58)x._excede=true;const fs=Math.max(58,s0),by=Math.max(A.t+fs*.8,cy-ra-72);
    fonte(x,F.bit,fs,.005);x.strokeStyle=t.tit;x.lineWidth=2.4;x.lineJoin='round';x.textAlign='center';x.textBaseline='alphabetic';x.strokeText(tt,W/2,by);x.textAlign='left';x.letterSpacing='0px';
  }
  circulo(x,s,t.forma,cy,ra);
  await produto(x,s,cy,ra);
  titulo(x,(s.texto||'').toUpperCase(),{x:W/2,y:cy+ra+64,w:900,hmax:170,fam:F.neg,max:74,min:40,lh:1.08,tr:0,cor:t.tit,al:'center'});
  await logo(x,'terciaria',t.tit,W/2,A.b-66,140,'center');
},
async paleta(x,s,H,t,A){
  await logo(x,'terciaria',t.logo,90,A.t+10,130);assinatura(x,s,t.logo,W-90,A.t+36,.92,'right');
  const ini=A.t+(x._logo||temAss(s)?130:20),r=titulo(x,s.titulo,{x:86,y:ini,w:900,hmax:240,fam:F.spa,max:78,min:44,lh:1.1,tr:-.02,cor:t.tit});
  const b=corpo(x,s.texto,{x:90,base:A.b,w:900,s:42,cor:t.txt,hmax:120});
  const y=ini+r.h+50,h=A.b-b.h-(b.h?40:0)-y,nomes=lista(s.tipo==='lith'?'Lith':'Natureshell').slice(0,9),N=nomes.length,g=N>6?10:16,w=(900-g*(N-1))/N;
  for(let k=0;k<N;k++){const c=nomes[k],i=await img(corDe(c).textura),px=90+k*(w+g);x.save();rr(x,px,y,w,h,18);x.clip();if(i){const e=Math.max(w/i.width,h/i.height);x.drawImage(i,px-(i.width*e-w)/2,y,i.width*e,i.height*e)}
    const gr=x.createLinearGradient(0,y+h*.35,0,y+h);gr.addColorStop(0,'rgba(43,28,10,0)');gr.addColorStop(1,'rgba(43,28,10,.6)');x.fillStyle=gr;x.fillRect(px,y,w,h);
    const fs=Math.min(92,w*.56);x.translate(px+w/2+fs*.33,y+h-30);x.rotate(-Math.PI/2);fonte(x,F.com,fs,-.02);x.fillStyle='#FFF2E4';x.fillText(c,0,0);x.restore()}x.letterSpacing='0px';
},
async cta(x,s,H,t,A){
  const r=ajustar(x,s.titulo||'',F.fin,124,56,860,500,1.16,-.02),m=(A.t+A.b)/2-r.h/2+(x._logo?10:-25);
  await simbolo(x,t.tit,W/2,m-130,240,'center');
  titulo(x,s.titulo,{x:W/2,y:m,w:860,hmax:r.h+2,fam:F.fin,max:r.s,min:r.s,lh:1.16,tr:-.02,cor:t.tit,al:'center'});
  corpo(x,s.texto,{x:W/2,y:m+r.h+50,w:760,s:44,cor:t.txt,al:'center'});
}};

const altura=f=>f==='9:16'?1920:1350;
async function desenhar(s,formato,esc){
  const H=altura(formato),c=document.createElement('canvas');esc=esc||1;c.width=Math.round(W*esc);c.height=Math.round(H*esc);
  const x=c.getContext('2d');x.scale(esc,esc);x.imageSmoothingQuality='high';const t=TEMAS[s.tema]||TEMAS.bronze,A=formato==='9:16'?{t:270,b:1560}:{t:110,b:1240};
  x._logo=temLogo(s);x.fillStyle=t.bg;x.fillRect(0,0,W,H);
  await (D[s.layout]||D.texto)(x,s,H,t,A);
  if(s.ilustrativa){fonte(x,F.tx,24);const claro=s.layout==='foto'||s.layout==='cor'||s.layout==='painel';x.textAlign=claro?'right':'center';x.fillStyle=claro?'#FFF2E4':t.txt;x.fillText('Imagem meramente ilustrativa',s.layout==='cor'?660:claro?W-40:W/2,H-32);x.textAlign='left'}
  return{canvas:c,excede:!!x._excede,areas:x._areas||[]};
}
window.Mono={TEMAS,LAYOUTS,CORES,ASSINA,CIRCULOS,temLogo,temAss,srcProduto,corDe,lista,ehLith,setExtras:e=>extras=e,W,altura,desenhar,setAcharFoto:f=>acharFoto=f,
  fontes:()=>Promise.all(Object.values(F).concat('NY','NY Medium').map(f=>document.fonts.load(`40px "${f}"`)))};
})();
