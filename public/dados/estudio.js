(function(){
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copia=o=>JSON.parse(JSON.stringify(o)),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const NOMES={post:'Post',carrossel:'Carrossel',reel:'Reel',story:'Story'};
const STATUS={rascunho:'Rascunho',pronto:'Pronto',publicado:'Publicado'};
const PILARES=['Cores','Especificação','Técnico','Obra real','Marca','Lith'];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const deIso=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
const tela=$('#tela'),modal=$('#modal');

/* ── armazenamento ── */
let est={posts:[]},minhas=[],cores=[];
/* No computador, o servidor guarda tudo em salvos/, e rev evita que uma aba apague o trabalho de outra.
   Publicado na internet, o site não tem servidor: cada navegador guarda o próprio trabalho. */
const LOCAL=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
let banco=null;
const abrirBanco=()=>new Promise((r,x)=>{const q=indexedDB.open('mono-estudio',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error)});
const lerBanco=k=>new Promise((r,x)=>{const q=banco.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error)});
const gravarBanco=(k,v)=>new Promise(r=>{try{const t=banco.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>{falha='';r(true)};t.onerror=t.onabort=()=>{falha='navegador';r(false)}}catch(e){falha='navegador';r(false)}});
const revs={},ultimo={};let filaSalvar=Promise.resolve(),falha='';
const FALHAS={navegador:'Não foi possível salvar neste navegador. Use "Salvar cópia" para não perder o trabalho.',rede:'Não foi possível salvar. Confira se o servidor está ligado.',conflito:'O Estúdio foi alterado em outra aba. Recarregue a página para continuar.'};
async function ler(k){if(!LOCAL){banco=banco||await abrirBanco();return lerBanco(k)}const r=await fetch('/api/'+k);if(!r.ok)throw Error('leitura '+k);const o=await r.json();revs[k]=o.rev;ultimo[k]=JSON.stringify(o.valor);return o.valor}
const gravar=(k,v)=>{const s=JSON.stringify(v);if(!LOCAL)return gravarBanco(k,JSON.parse(s));return filaSalvar=filaSalvar.then(async()=>{
  if(s===ultimo[k])return true;
  try{const body=`{"rev":${revs[k]},"valor":${s}}`,r=await fetch('/api/'+k,{method:'PUT',headers:{'Content-Type':'application/json'},body,keepalive:body.length<2e4});
    if(r.status===409){falha='conflito';return false}if(!r.ok)throw 0;revs[k]=(await r.json()).rev;ultimo[k]=s;falha='';return true}
  catch(e){falha='rede';return false}})};
let tmr,pronto=false;const salvar=()=>{clearTimeout(tmr);tmr=setTimeout(descarregar,350)};
async function descarregar(){clearTimeout(tmr);if(pronto&&!await gravar('estado',est))avisar(FALHAS[falha])}
addEventListener('pagehide',()=>descarregar());
const fotos=()=>minhas.concat(MONO_FOTOS),foto=id=>fotos().find(f=>f.id===id);
/* composições enviadas ficam junto das fotos, com tipo "produto" */
const PRODUTOS=()=>[['pilha-lith','Lith, 3 acabamentos'],['composicao','Composição ripada'],['pilha-ripado','Ripados, 5 cores'],['pilha-liso','Forros, 5 cores'],...Mono.CORES.map(c=>['ripado:'+c,'Ripado '+c]),...Mono.CORES.map(c=>['liso:'+c,'Liso '+c])];
const nomeProduto=id=>foto(id)?.rotulo||PRODUTOS().find(p=>p[0]===id)?.[1]||'Composição ripada';
Mono.setAcharFoto(foto);

let tAviso;function avisar(t){const a=$('#aviso');a.textContent=t;a.classList.add('on');clearTimeout(tAviso);tAviso=setTimeout(()=>a.classList.remove('on'),2800)}
async function copiar(t,msg){try{await navigator.clipboard.writeText(t)}catch(e){const x=document.createElement('textarea');x.value=t;(modal.open?modal:document.body).append(x);x.select();document.execCommand('copy');x.remove()}avisar(msg||'Copiado')}
function baixar(blob,nome){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
const slug=t=>(t||'post').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'post';
function abrirModal(html,med){modal.className=med?'med':'';modal.innerHTML=html;if(!modal.open)modal.showModal();$$('[data-fechar]',modal).forEach(b=>b.onclick=()=>modal.close())}
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
const cabModal=t=>`<div class="mt"><h2>${esc(t)}</h2><button class="liso" data-fechar>Fechar</button></div>`;

/* ── navegação ── */
let aba='ideias',atual=null,sl=0,sub='arte',mesRef=new Date();
function ir(a){aba=a;$$('#abas button').forEach(b=>{b.classList.toggle('on',b.dataset.aba===a);b.setAttribute('aria-current',b.dataset.aba===a?'page':'false')});tela.scrollTop=0;({ideias,estudio,calendario,referencias})[a]()}
$$('#abas button').forEach(b=>b.onclick=()=>ir(b.dataset.aba));

const formatoDe=t=>t==='reel'||t==='story'?'9:16':'4:5';
const juntar=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
const ideiasTodas=()=>MONO_IDEIAS.concat(cores.map(c=>MONO_MODELO_COR(c,{fotos:fotos().filter(f=>f.cor===c.nome).map(f=>f.id).slice(0,3)})));
const legendaLith=t=>t.replace('{LITH}',juntar(Mono.lista('Lith')));
function criar(i,data){const p={id:uid(),ideia:i.id,titulo:i.titulo,pilar:i.pilar,tipo:i.tipo,formato:formatoDe(i.tipo),slides:copia(i.slides),legenda:legendaLith(i.legenda||''),tags:i.tags||'',cenas:copia(i.cenas||[]),nota:i.nota||'',data:data||'',status:'rascunho'};est.posts.push(p);salvar();return p}
function abrirPost(p){atual=p.id;sl=0;sub='arte';ir('estudio')}

/* miniaturas sob demanda, uma por vez */
const fila=[];let rodando=false;
async function roda(){if(rodando)return;rodando=true;while(fila.length){const[el,s,f]=fila.shift();if(!el.isConnected)continue;const r=await Mono.desenhar(s,f,.36);el.querySelector('canvas')?.remove();el.prepend(r.canvas)}rodando=false}
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){obs.unobserve(e.target);fila.push(e.target._m);roda()}}),{rootMargin:'300px'});
const mini=(el,s,f)=>{el._m=[el,s,f];obs.observe(el)};

/* ── IDEIAS ── */
let fp='Todos',ft='Todos',busca='';
/* intercala os pilares para a primeira tela mostrar variedade */
const ordenar=()=>{const g=['Obra real','Lith','Especificação','Cores','Técnico','Marca'].map(p=>ideiasTodas().filter(i=>i.pilar===p)),o=[];while(g.some(l=>l.length))g.forEach(l=>l.length&&o.push(l.shift()));return o};
function ideias(){
  tela.innerHTML=`<div class="pag"><div class="cab"><div><h1>O que vamos publicar?</h1><p>${ideiasTodas().length} conteúdos prontos para editar, com arte e legenda, feitos com o catálogo, as fotos e os vídeos da pasta MONO.</p></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="bt sec" id="branco">Criar do zero</button><button class="bt" id="pedir">Pedir ao Claude</button></div></div>
  <div class="filtros"><div class="grupo" id="fp">${['Todos',...PILARES].map(p=>`<button class="chip ${p===fp?'on':''}" data-v="${p}">${p}</button>`).join('')}</div>
  <div class="grupo" id="ft">${['Todos','carrossel','post','reel','story'].map(p=>`<button class="chip ${p===ft?'on':''}" data-v="${p}">${NOMES[p]||'Todos os formatos'}</button>`).join('')}</div>
  <input class="busca" id="bus" type="search" placeholder="Buscar tema" aria-label="Buscar tema" value="${esc(busca)}"></div><div class="grade" id="grade"></div></div>`;
  const lista=()=>{
    const n=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(),q=n(busca);
    const r=ordenar().filter(i=>(fp==='Todos'||i.pilar===fp)&&(ft==='Todos'||i.tipo===ft)&&(!q||n(i.titulo+i.legenda+i.pilar).includes(q)));
    const g=$('#grade');g.innerHTML=r.length?r.map(i=>{const u=est.posts.filter(p=>p.ideia===i.id).length;return `<button class="card" data-id="${i.id}"><div class="mini"></div><h3>${esc(i.titulo)}</h3><small>${i.pilar}, ${NOMES[i.tipo].toLowerCase()}${i.tipo==='carrossel'?` de ${i.slides.length}`:''}${u?` <span class="usado">· já usado</span>`:''}</small></button>`}).join(''):'<p>Nenhum conteúdo com esses filtros.</p>';
    $$('.card',g).forEach(c=>{const i=r.find(x=>x.id===c.dataset.id);mini($('.mini',c),i.slides[0],formatoDe(i.tipo));c.onclick=()=>abrirPost(criar(i))});
  };lista();
  $$('#fp button').forEach(b=>b.onclick=()=>{fp=b.dataset.v;$$('#fp button').forEach(x=>x.classList.toggle('on',x===b));lista()});
  $$('#ft button').forEach(b=>b.onclick=()=>{ft=b.dataset.v;$$('#ft button').forEach(x=>x.classList.toggle('on',x===b));lista()});
  $('#bus').oninput=e=>{busca=e.target.value;lista()};
  $('#branco').onclick=()=>abrirPost(criar({id:'',titulo:'Novo conteúdo',pilar:'Marca',tipo:'post',slides:[{layout:'foto',tema:'bronze',titulo:'Escreva o título',texto:'',foto:'obra-sala'}],legenda:'',tags:'#arquitetura #designdeinteriores #revestimentovinilico'}));
  $('#pedir').onclick=pedirClaude;
}

/* ── revisão de legenda e arte, com base no catálogo ── */
const REGRAS=[
 [/n[ãa]o (mofa|d[áa] mofo)|(à|a) prova de mofo|livre de mofo|sem mofo/i,'Promessa sobre mofo','O catálogo diz que o PVC "dificulta a proliferação de mofo".'],
 [/imperme[áa]vel|(à|a) prova d.?[áa]gua/i,'Impermeável','Use "resistente à umidade". O catálogo não fala em impermeável.'],
 [/contrapiso|\bpisos? vin[íi]lic/i,'Piso','A linha MONO é para paredes e tetos.'],
 [/madeira (maci[çc]a|natural|de verdade|nobre|de lei)/i,'Madeira','O material é PVC com textura de madeira. Evite dar a entender que é madeira.'],
 [/incombust[íi]vel|n[ãa]o pega fogo|antichamas?|(à|a) prova de fogo/i,'Fogo','Use a classificação do catálogo: Classe IIA - d0.'],
 [/para sempre|eterno|vital[íi]ci|indestrut[íi]vel|nunca (estraga|empena|risca)|n[ãa]o empena/i,'Promessa absoluta','O catálogo fala em estabilidade e consistência ao longo do tempo.'],
 [/#(arch|interior(design|s\b)|wood|slatted|highend|modern|luxury|material(design|s\b)|paneling)/i,'Hashtag em inglês','O público da MONO está no Brasil. Prefira hashtags em português.','av'],
 [/R\$\s?\d/,'Preço','Confirme o valor com o comercial antes de publicar.','av']];
function revisar(p){
  const out=[],arte=p.slides.map(s=>[s.titulo,s.texto,s.numero,s.rotulo1,s.rotulo2].filter(Boolean).join(' ')).join('\n'),tudo=[p.titulo,p.legenda,p.tags,arte,(p.cenas||[]).map(c=>c[2]+' '+c[3]).join('\n')].join('\n');
  for(const[r,t,d,c]of REGRAS){const m=tudo.match(r);if(m)out.push([c||'er',t,`Trecho: “${m[0]}”. ${d}`])}
  const lith=p.pilar==='Lith'||/\blith\b|pedra flex/i.test(tudo);
  if(!lith&&/[áa]rea externa|ao ar livre|fachada|varanda|sacada/i.test(p.legenda+arte)&&!/cobert|protegid/i.test(p.legenda+arte))out.push(['er','Área externa','Diga que a área precisa ser coberta ou protegida. Exposição solar não é indicada.']);
  if(!lith&&/banheiro|lavabo/i.test(p.legenda+arte)&&!/fora do box|dentro do box|lavabo/i.test(p.legenda+arte))out.push(['er','Banheiro','Inclua "fora do box".']);
  const us=p.slides.flatMap(s=>{const c=Mono.LAYOUTS[s.layout]?.campos||[];return[c.includes('foto')&&s.foto,c.includes('foto2')&&s.foto2]}).filter(Boolean).map(foto).filter(Boolean);
  if(us.some(f=>f.tipo==='ilustrativa')&&!us.some(f=>f.tipo==='real')&&/obra real|projeto entregue|obra entregue|nosso cliente|resultado real/i.test(tudo))out.push(['er','Imagem ilustrativa','O texto fala em obra real, mas as fotos são ilustrativas.']);
  else if(us.some(f=>f.tipo==='ilustrativa'))out.push(['av','Imagem ilustrativa','Há foto ilustrativa na arte. Se quiser, ative o aviso em "Arte".']);
  if(/Descreva (aqui )?a textura/.test(p.legenda+arte))out.push(['er','Texto a completar','Troque o trecho "Descreva a textura" na arte e na legenda.']);
  if(us.some(f=>f.direitos))out.push(['av','Direito de uso','Há foto de ambiente da Lith sem origem confirmada. Verifique se a MONO pode publicá-la.']);
  if(p.tipo!=='story'){
    if(!p.legenda.trim())out.push(['er','Legenda vazia','Escreva a legenda antes de publicar.']);
    else if(!/\?|comente|salve|envie|mande|marque|chame|pe[çc]a|baixe|acesse|link|arraste|conhe[çc]a|veja mais/i.test(p.legenda))out.push(['av','Sem chamada','Feche com um convite: salvar, comentar, baixar o catálogo ou chamar no direct.']);
    const n=(p.tags.match(/#/g)||[]).length+(p.legenda.match(/#/g)||[]).length;if(n>30)out.push(['er','Hashtags demais',`São ${n}. O limite do Instagram é 30.`]);
    if((p.legenda+'\n\n'+p.tags).length>2200)out.push(['er','Legenda longa','Passou de 2.200 caracteres.']);
  }
  if(p.slides.length>20)out.push(['er','Slides demais','O carrossel aceita até 20.']);
  if(p.nota)out.push(['av','Confirme antes',p.nota]);
  return out;
}

/* ── ESTÚDIO ── */
let vez=0,areas=[];
function estudio(){
  const p=est.posts.find(x=>x.id===atual);
  if(!p){tela.innerHTML=`<div class="vazio"><h2>Nenhum conteúdo aberto</h2><p>Escolha uma ideia ou abra um post do calendário.</p><button class="bt" id="vi">Ver ideias</button></div>`;$('#vi').onclick=()=>ir('ideias');return}
  sl=Math.max(0,Math.min(sl,p.slides.length-1));
  tela.innerHTML=`<div class="est"><div class="tiras" id="tiras"></div><div class="palco"><div class="barra"><input id="tit" value="${esc(p.titulo)}" aria-label="Nome do conteúdo">
   <div class="seg" id="fmt" role="group" aria-label="Formato"><button data-f="4:5">Feed 4:5</button><button data-f="9:16">Story 9:16</button></div>
   <button class="bt" id="bx">${p.slides.length>1?'Baixar tudo':'Baixar PNG'}</button></div>
   <div class="quadro" id="quadro"></div><div class="rodape" id="rod"></div></div>
   <aside class="lado"><div class="sub" id="sub"><button data-s="arte">Arte</button><button data-s="legenda">Legenda</button>${p.tipo==='reel'||p.cenas?.length?'<button data-s="roteiro">Roteiro</button>':''}<button data-s="plano">Publicação</button></div><div class="form" id="form"></div></aside></div>`;
  $('#tit').oninput=e=>{p.titulo=e.target.value;salvar()};
  $$('#fmt button').forEach(b=>{b.classList.toggle('on',b.dataset.f===p.formato);b.onclick=()=>{p.formato=b.dataset.f;salvar();estudio()}});
  $('#bx').onclick=()=>exportar(p);
  $$('#sub button').forEach(b=>{b.classList.toggle('on',b.dataset.s===sub);b.onclick=()=>{sub=b.dataset.s;$$('#sub button').forEach(x=>x.classList.toggle('on',x===b));painel(p)}});
  $('#rod').innerHTML=`<button class="liso" data-a="cima">Mover para trás</button><button class="liso" data-a="baixo">Mover para frente</button><button class="liso" data-a="dup">Duplicar</button><button class="liso" data-a="png">Baixar este slide</button><button class="liso perigo" data-a="del">Excluir slide</button>`;
  $$('#rod button').forEach(b=>b.onclick=async()=>{const a=b.dataset.a,S=p.slides;
    if(a==='cima'&&sl>0){[S[sl-1],S[sl]]=[S[sl],S[sl-1]];sl--}
    if(a==='baixo'&&sl<S.length-1){[S[sl+1],S[sl]]=[S[sl],S[sl+1]];sl++}
    if(a==='dup'){S.splice(sl+1,0,copia(S[sl]));sl++}
    if(a==='png'){const r=await Mono.desenhar(S[sl],p.formato,1);return r.canvas.toBlob(bl=>baixar(bl,`${slug(p.titulo)}-${String(sl+1).padStart(2,'0')}.png`))}
    if(a==='del'){if(S.length===1)return avisar('O conteúdo precisa de pelo menos um slide');S.splice(sl,1);sl=Math.max(0,sl-1)}
    tipoAuto(p);salvar();estudio()});
  tiras(p);ver(p);painel(p);
}
function tipoAuto(p){if(p.tipo==='post'&&p.slides.length>1)p.tipo='carrossel';else if(p.tipo==='carrossel'&&p.slides.length===1)p.tipo='post'}
function tiras(p){
  const t=$('#tiras');t.innerHTML=p.slides.map((s,i)=>`<button class="tira ${i===sl?'on':''}" data-i="${i}" aria-label="Slide ${i+1}"><i>${i+1}</i></button>`).join('')+'<button class="add" id="ad">Novo slide</button>';
  $$('.tira',t).forEach(b=>{const i=+b.dataset.i;Mono.desenhar(p.slides[i],p.formato,.12).then(r=>b.prepend(r.canvas));b.onclick=()=>{sl=i;$$('.tira').forEach(x=>x.classList.toggle('on',x===b));ver(p);if(sub==='arte')painel(p)}});
  $('#ad').onclick=()=>{p.slides.splice(sl+1,0,{layout:'texto',tema:'bege',titulo:'Novo título',texto:'Escreva o texto deste slide.',seta:true});sl++;tipoAuto(p);salvar();sub='arte';estudio()};
}
async function ver(p){
  const v=++vez,s=p.slides[sl],r=await Mono.desenhar(s,p.formato,1);if(v!==vez||aba!=='estudio')return;
  const q=$('#quadro');if(!q)return;areas=r.areas;r.canvas.classList.toggle('arrasta',areas.length>0);q.replaceChildren(r.canvas);
  const ex=$('#excede');if(ex)ex.hidden=!r.excede;
  const tb=$(`.tira[data-i="${sl}"]`);if(tb){const c=document.createElement('canvas');c.width=130;c.height=Math.round(130*r.canvas.height/r.canvas.width);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(r.canvas,0,0,c.width,c.height);tb.querySelector('canvas')?.remove();tb.prepend(c)}
}
/* arrastar a foto no próprio quadro */
let arr=null;
tela.addEventListener('pointerdown',e=>{
  if(!e.target.matches('#quadro canvas'))return;const c=e.target,b=c.getBoundingClientRect(),k=1080/b.width,x=(e.clientX-b.left)*k,y=(e.clientY-b.top)*k;
  const a=areas.find(a=>x>=a.a&&x<=a.a+a.w&&y>=a.b&&y<=a.b+a.h);if(!a)return;arr={a,k,x:e.clientX,y:e.clientY};e.preventDefault()});
addEventListener('pointermove',e=>{if(!arr)return;const p=est.posts.find(x=>x.id===atual);if(!p)return;const s=p.slides[sl],{a,k}=arr,n=a.segunda?'2':'';
  const lim=v=>Math.max(0,Math.min(1,v));
  if(a.livre){s.ox=lim(a.fx+(e.clientX-arr.x)*k/a.sx);s.oy=lim(a.fy+(e.clientY-arr.y)*k/a.sy);return ver(p)}
  if(a.sx>1)s['px'+n]=lim(a.fx-(e.clientX-arr.x)*k/a.sx);if(a.sy>1)s['py'+n]=lim(a.fy-(e.clientY-arr.y)*k/a.sy);ver(p)});
addEventListener('pointerup',()=>{if(arr){arr=null;salvar()}});

function painel(p){({arte:pArte,legenda:pLegenda,roteiro:pRoteiro,plano:pPlano})[sub](p)}
function pArte(p){
  const s=p.slides[sl],L=Mono.LAYOUTS[s.layout]||Mono.LAYOUTS.texto,tem=c=>L.campos.includes(c),f=$('#form');
  const bfoto=(k,r)=>{const o=foto(s[k]),z=k==='foto'?'zoom':'zoom2';return `<div class="campo"><span class="rot">${r}</span><div class="fotoat">${o?`<img src="${o.mini}" alt="">`:''}<div>${o?esc(o.rotulo):'Nenhuma foto'}${o?`<br><span style="color:var(--bronze)">${o.tipo==='real'?'Obra real':o.tipo==='minha'?'Enviada por você':'Ilustrativa'}</span>`:''}</div><button class="bt sec" data-troca="${k}">Trocar</button></div>${o?`<label class="faixa">Zoom<input type="range" min="1" max="2.6" step="0.02" value="${s[z]||1}" data-z="${z}"></label><p class="dica">Arraste a foto no quadro para reposicionar.</p>`:''}</div>`};
  const bproduto=()=>`<div class="campo"><span class="rot">Composição</span><div class="fotoat"><img class="inteira" src="${Mono.srcProduto(s.objeto)||MONO_PRODUTOS.composicao}" alt=""><div>${esc(nomeProduto(s.objeto))}</div><button class="bt sec" data-prod>Trocar</button></div><label class="faixa">Tamanho<input type="range" min="0.5" max="1.6" step="0.02" value="${s.escala||1}" data-z="escala"></label><p class="dica">Arraste a composição no quadro para reposicionar. ${s.ox!=null||s.escala?'<button class="liso" data-centro>Centralizar</button>':''}</p></div>
  <div class="campo"><span class="rot">Círculo</span>${ops('circulo',[['','Automático'],...Object.entries(Mono.CIRCULOS).map(([k,c])=>[k,Mono.TEMAS[k].nome,c]),['sem','Sem círculo']])}</div>`;
  const ops=(k,lista)=>`<div class="ops">${lista.map(([v,n,c])=>`<button data-k="${k}" data-v="${v}" class="${(s[k]||'')===v?'on':''}">${c?`<i style="background:${c}"></i>`:''}${n}</button>`).join('')}</div>`;
  const chips=l=>Mono.lista(l).map(c=>[esc(c),esc(c),Mono.corDe(c).hex]),blocoCor=(k,r)=>`<div class="campo"><span class="rot">${r} Natureshell</span>${ops(k,chips('Natureshell'))}<span class="rot" style="margin-top:10px">${r} Lith</span>${ops(k,chips('Lith'))}</div>`;
  const dicaTx={tabela:'Uma linha por item, no formato "Nome: valor".'}[s.layout]||'Para negrito, use <code>**palavra**</code>. Para lista, comece a linha com <code>- </code>';
  f.innerHTML=`<div class="campo"><span class="rot">Layout</span><div class="lays">${Object.entries(Mono.LAYOUTS).map(([k,v])=>`<button data-l="${k}" class="${k===s.layout?'on':''}">${v.nome}</button>`).join('')}</div></div>
  ${s.layout==='foto'?'':`<div class="campo"><span class="rot">Fundo</span>${ops('tema',Object.entries(Mono.TEMAS).map(([k,v])=>[k,v.nome,v.bg]))}</div>`}
  ${tem('objeto')?bproduto():''}
  ${tem('titulo')?`<div class="campo"><label for="i1">${L.nomes?.titulo||'Título'}</label><textarea id="i1" rows="2" data-t="titulo">${esc(s.titulo)}</textarea></div>`:''}
  ${tem('numero')?`<div class="campo"><label for="i2">Número em destaque</label><input id="i2" type="text" data-t="numero" value="${esc(s.numero)}"></div>`:''}
  ${tem('texto')?`<div class="campo"><label for="i3">${L.nomes?.texto||'Texto'}</label><textarea id="i3" rows="4" data-t="texto">${esc(s.texto)}</textarea>${L.nomes?'':`<p class="dica">${dicaTx}</p>`}</div>`:''}
  ${tem('rotulos')?`<div class="campo linha2"><div><label class="rot" for="i4">Primeira foto</label><input id="i4" type="text" data-t="rotulo1" value="${esc(s.rotulo1)}"></div><div><label class="rot" for="i5">Segunda foto</label><input id="i5" type="text" data-t="rotulo2" value="${esc(s.rotulo2)}"></div></div>`:''}
  <p id="excede" class="dica perigo" hidden>O texto não cabe neste layout. Encurte para manter a leitura.</p>
  ${tem('cor')?blocoCor('cor','Cor'):''}
  ${tem('cor2')?blocoCor('cor2','Segunda cor'):''}
  ${tem('perfil')?`<div class="campo"><span class="rot">Amostra</span>${ops('perfil',[['ripado','Ripado'],['liso','Liso']])}</div>`:''}
  ${tem('foto')?bfoto('foto',tem('foto2')?'Primeira foto':'Foto'):''}${tem('foto2')?bfoto('foto2','Segunda foto'):''}
  ${tem('seta')?`<label class="chk"><input type="checkbox" data-c="seta" ${s.seta?'checked':''}>Seta para arrastar</label>`:''}
  ${tem('glifos')?`<label class="chk"><input type="checkbox" data-c="glifos" ${s.glifos?'checked':''}>Símbolos de ripado e liso</label>`:''}
  ${tem('foto')?`<label class="chk"><input type="checkbox" data-c="ilustrativa" ${s.ilustrativa?'checked':''}>Aviso "Imagem meramente ilustrativa"</label>`:''}
  ${s.layout==='textura'?'':`<label class="chk"><input type="checkbox" data-c="logo" ${Mono.temLogo(s)?'checked':''}>Mostrar logo da MONO</label>`}
  ${Mono.ASSINA.includes(s.layout)?`<label class="chk"><input type="checkbox" data-c="assina" ${Mono.temAss(s)?'checked':''}>Mostrar nome da linha</label>`:''}
  ${p.slides.length>1?`<p class="dica" style="margin:0 0 12px"><button class="liso" data-todos>${Mono.temLogo(s)?'Mostrar o logo em todos os slides':'Tirar o logo de todos os slides'}</button></p>`:''}
  <label class="chk"><input type="checkbox" data-lith ${s.tipo==='lith'?'checked':''}>Assinar como Lith</label>`;
  const muda=re=>{salvar();ver(p);if(re)pArte(p)};
  $$('[data-l]',f).forEach(b=>b.onclick=()=>{const n=b.dataset.l;s.layout=n;const c=Mono.LAYOUTS[n].campos;if(c.includes('foto')&&!s.foto)s.foto='obra-sala';if(c.includes('foto2')&&!s.foto2)s.foto2='obra-depois';if(c.includes('cor')&&!s.cor)s.cor='Nogueira';if(c.includes('cor2')&&!s.cor2)s.cor2='Cedro';if(c.includes('objeto')&&!s.objeto)s.objeto='composicao';if(c.includes('numero')&&!s.numero)s.numero='5';if(c.includes('rotulos')&&!s.rotulo1){s.rotulo1='Antes';s.rotulo2='Depois'}if(!s.tema)s.tema='bege';muda(1)});
  $$('[data-k]',f).forEach(b=>b.onclick=()=>{const k=b.dataset.k,ant=s[k];s[k]=b.dataset.v;if(k==='cor')s.tipo=Mono.corDe(s.cor).linha==='Lith'?'lith':'';if(k==='cor'&&(s.titulo===ant||(s.layout==='cor'&&!s.titulo)))s.titulo=s.cor;muda(1)});
  $$('[data-t]',f).forEach(i=>i.oninput=()=>{s[i.dataset.t]=i.value;muda()});
  $$('[data-z]',f).forEach(i=>i.oninput=()=>{s[i.dataset.z]=+i.value;muda()});
  $$('[data-c]',f).forEach(i=>i.onchange=()=>{s[i.dataset.c]=i.checked;muda(i.dataset.c==='logo')});
  if($('[data-todos]',f))$('[data-todos]',f).onclick=()=>{const v=Mono.temLogo(s);p.slides.forEach(x=>x.logo=v);salvar();estudio();avisar(v?'Logo em todos os slides':'Logo retirado de todos os slides')};
  if($('[data-prod]',f))$('[data-prod]',f).onclick=()=>escolherProduto(s.objeto,id=>{s.objeto=id;delete s.ox;delete s.oy;delete s.escala;muda(1)});
  if($('[data-centro]',f))$('[data-centro]',f).onclick=()=>{delete s.ox;delete s.oy;delete s.escala;muda(1)};
  $('[data-lith]',f).onchange=e=>{s.tipo=e.target.checked?'lith':'';muda()};
  $$('[data-troca]',f).forEach(b=>b.onclick=()=>escolherFoto(s[b.dataset.troca],id=>{const k=b.dataset.troca,n=k==='foto'?'':'2';s[k]=id;delete s['px'+n];delete s['py'+n];delete s['zoom'+n];muda(1)}));
}
function pLegenda(p){
  const f=$('#form');f.innerHTML=`<div class="campo"><label for="lg">${p.tipo==='story'?'Orientação do story':'Legenda'}</label><textarea id="lg" rows="13">${esc(p.legenda)}</textarea><p class="dica" id="ct"></p></div>
  <div class="campo"><label for="tg">Hashtags</label><textarea id="tg" rows="3">${esc(p.tags)}</textarea></div>
  <div style="display:flex;gap:8px;margin-bottom:24px"><button class="bt" id="cp">Copiar legenda</button><button class="bt sec" id="ot">Pedir outra versão</button></div>
  <h3 style="font-size:17px;margin-bottom:10px">Revisão pelo catálogo</h3><ul class="rev" id="rev"></ul>`;
  const at=()=>{$('#ct').textContent=`${(p.legenda+(p.tags?'\n\n'+p.tags:'')).length} de 2.200 caracteres, ${(p.tags.match(/#/g)||[]).length} hashtags`;const r=revisar(p);$('#rev').innerHTML=r.length?r.map(([c,t,d])=>`<li class="${c}"><b>${esc(t)}.</b> ${esc(d)}</li>`).join(''):'<li class="bom">Nada a corrigir.</li>'};at();
  $('#lg').oninput=e=>{p.legenda=e.target.value;salvar();at()};$('#tg').oninput=e=>{p.tags=e.target.value;salvar();at()};
  $('#cp').onclick=()=>copiar([p.legenda,p.tags].filter(Boolean).join('\n\n'),'Legenda copiada');
  $('#ot').onclick=()=>copiar(`${contexto()}\n\nReescreva a legenda abaixo em 3 versões: uma mais curta, uma mais técnica para arquitetos e uma direta para quem está reformando. Mantenha os fatos e feche com uma chamada.\n\nTema: ${p.titulo}\nLegenda atual:\n${p.legenda}`,'Pedido copiado. Cole no Claude.');
}
function pRoteiro(p){
  const f=$('#form'),C=p.cenas=p.cenas||[];
  f.innerHTML=`<p class="dica" style="margin:0 0 12px">Cada cena aponta para o vídeo que já está na pasta MONO.</p>${C.map((c,i)=>`<div class="cena"><div class="linha2"><input data-i="${i}" data-j="0" value="${esc(c[0])}" aria-label="Tempo"><input data-i="${i}" data-j="1" value="${esc(c[1])}" aria-label="Imagem"></div><input data-i="${i}" data-j="2" value="${esc(c[2])}" placeholder="Fala" aria-label="Fala"><input data-i="${i}" data-j="3" value="${esc(c[3])}" placeholder="Texto na tela" aria-label="Texto na tela"><div class="arq">${esc(c[4])}</div><button class="liso perigo" style="padding:3px 0;font-size:13.5px" data-x="${i}">Excluir cena</button></div>`).join('')}
  <div style="display:flex;gap:8px;margin-top:16px"><button class="bt" id="cr">Copiar roteiro</button><button class="bt sec" id="nc">Nova cena</button></div>`;
  $$('[data-j]',f).forEach(i=>i.oninput=()=>{C[+i.dataset.i][+i.dataset.j]=i.value;salvar()});
  $$('[data-x]',f).forEach(b=>b.onclick=()=>{C.splice(+b.dataset.x,1);salvar();pRoteiro(p)});
  $('#nc').onclick=()=>{C.push(['','','','','Gravar']);salvar();pRoteiro(p)};
  $('#cr').onclick=()=>copiar(roteiro(p),'Roteiro copiado');
}
const roteiro=p=>`${p.titulo}\n\n`+p.cenas.map(c=>`${c[0]}  ${c[1]}\nFala: ${c[2]}\nNa tela: ${c[3]}\nArquivo: ${c[4]}`).join('\n\n');
function pPlano(p){
  const f=$('#form');f.innerHTML=`<div class="campo"><label for="dt">Data de publicação</label><input id="dt" type="date" value="${p.data}"></div>
  <div class="campo"><label for="hr">Horário (Brasília)</label><input id="hr" type="time" value="${p.hora||''}"></div>
  <div class="campo"><span class="rot">Situação</span><div class="ops">${Object.entries(STATUS).map(([k,n])=>`<button data-st="${k}" class="${p.status===k?'on':''}">${n}</button>`).join('')}</div></div>
  <div class="campo linha2"><div><label class="rot" for="tp">Formato</label><select id="tp">${Object.entries(NOMES).map(([k,n])=>`<option value="${k}" ${p.tipo===k?'selected':''}>${n}</option>`).join('')}</select></div><div><label class="rot" for="pl">Pilar</label><select id="pl">${PILARES.map(n=>`<option ${p.pilar===n?'selected':''}>${n}</option>`).join('')}</select></div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="bt sec" id="dp">Duplicar conteúdo</button><button class="liso perigo" id="ex">Excluir conteúdo</button></div>
  <div class="campo" style="margin-top:26px"><span class="rot">Pacote para publicação</span><p class="dica" style="margin:0 0 10px">As artes em JPEG e um arquivo com legenda, data e horário, para a integração com o Instagram.</p><button class="bt sec" id="pk">Baixar pacote</button><ul class="rev" id="pkr" style="margin-top:12px"></ul></div>`;
  const faltas=d=>{$('#pkr').innerHTML=d.bloqueios.map(b=>`<li class="er"><b>${esc(b.titulo)}.</b> ${esc(b.detalhe)}</li>`).join('')||'<li class="bom">Pronto para publicar.</li>'};
  faltas(dadosPacote(p));
  $('#pk').onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{const r=await zipPacote(p);baixar(r.zip,`${slug(p.titulo)}-pacote.zip`);if($('#pkr'))faltas(r.dados);avisar(r.dados.podePublicar?'Pacote baixado':'Pacote baixado, com pontos a resolver antes de publicar')}catch(x){avisar('Não foi possível gerar o pacote.')}finally{b.disabled=false}};
  $('#dt').onchange=e=>{p.data=e.target.value;salvar();faltas(dadosPacote(p));avisar(p.data?'Agendado no calendário':'Data removida')};
  $('#hr').onchange=e=>{p.hora=e.target.value;salvar();faltas(dadosPacote(p))};
  $$('[data-st]',f).forEach(b=>b.onclick=()=>{p.status=b.dataset.st;salvar();pPlano(p)});
  $('#tp').onchange=e=>{p.tipo=e.target.value;p.formato=formatoDe(p.tipo);if(p.tipo==='reel'&&!p.cenas)p.cenas=[];salvar();estudio()};$('#pl').onchange=e=>{p.pilar=e.target.value;salvar()};
  $('#dp').onclick=()=>{const n=copia(p);n.id=uid();n.titulo+=' (cópia)';n.data='';n.hora='';n.status='rascunho';est.posts.push(n);salvar();abrirPost(n)};
  $('#ex').onclick=()=>{abrirModal(`${cabModal('Excluir este conteúdo?')}<div class="mc"><p>“${esc(p.titulo)}” sai do estúdio e do calendário. Não dá para desfazer.</p></div><div class="mp"><button class="bt sec" data-fechar>Cancelar</button><button class="bt" id="sim">Excluir</button></div>`,true);$('#sim').onclick=()=>{est.posts=est.posts.filter(x=>x!==p);atual=null;salvar();modal.close();ir('calendario')}};
}

/* ── fotos ── */
let ff='Todas',aoEnviar=null;
function escolherFoto(id,cb){
  const des=()=>{
    const fs=fotos().filter(f=>f.tipo!=='produto').filter(f=>ff==='Todas'||(ff==='Obra real'?f.tipo==='real':ff==='Minhas'?f.tipo==='minha':ff==='Ripado'?f.produto==='ripado':ff==='Liso'?f.produto==='liso':ff==='Lith'?f.produto==='lith':f.cor===ff));
    abrirModal(`${cabModal('Escolher foto')}<div class="mc"><div class="filtros"><div class="grupo">${['Todas','Obra real','Ripado','Liso','Lith','Minhas',...Mono.lista('Natureshell'),...Mono.lista('Lith')].map(n=>`<button class="chip ${n===ff?'on':''}" data-f="${esc(n)}">${esc(n)}</button>`).join('')}</div></div><div class="fotos">${fs.map(f=>`<button data-id="${esc(f.id)}" class="${f.id===id?'on':''}"><img src="${f.mini}" alt="" loading="lazy">${esc(f.rotulo)}<small>${f.tipo==='real'?'Obra real':f.tipo==='minha'?'Enviada por você':'Ilustrativa'}${f.cor?', '+esc(f.cor):''}</small></button>`).join('')||'<p>Nenhuma foto aqui ainda.</p>'}</div></div><div class="mp"><button class="bt" id="env">Enviar foto do computador</button></div>`);
    $$('[data-f]',modal).forEach(b=>b.onclick=()=>{ff=b.dataset.f;des()});
    $$('.fotos [data-id]',modal).forEach(b=>b.onclick=()=>{modal.close();cb(b.dataset.id)});
    $('#env').onclick=()=>{aoEnviar=des;$('#arqFoto').click()};
  };des();
}
$('#arqFoto').onchange=async e=>{
  let n=0;for(const a of [...e.target.files]){try{
    const b=await createImageBitmap(a,{imageOrientation:'from-image'}),red=(mx,q,corte)=>{const c=document.createElement('canvas');if(corte){c.width=180;c.height=225;const k=Math.max(180/b.width,225/b.height);c.getContext('2d').drawImage(b,(180-b.width*k)/2,(225-b.height*k)/2,b.width*k,b.height*k)}else{const k=Math.min(1,mx/Math.max(b.width,b.height));c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height)}return c.toDataURL('image/jpeg',q)};
    minhas.unshift({id:'minha-'+uid(),rotulo:a.name.replace(/\.[^.]+$/,''),tipo:'minha',cor:'',produto:'',src:red(1920,.86),mini:red(0,.75,1)});n++}catch(x){avisar(`Não consegui abrir ${a.name}. Use JPG ou PNG.`)}}
  e.target.value='';if(n){const ok=await gravar('fotos',minhas);ff='Minhas';aoEnviar&&aoEnviar();avisar(!ok?FALHAS[falha]:n===1?'Foto adicionada':`${n} fotos adicionadas`)}};

/* ── composições de produto ── */
function escolherProduto(id,cb){
  const des=()=>{
    const meus=minhas.filter(f=>f.tipo==='produto'),item=(k,src,n,m)=>`<div><button data-id="${esc(k)}" class="${k===id?'on':''}"><img src="${src}" alt="" loading="lazy">${esc(n)}</button>${m?`<button class="liso perigo" data-del="${esc(k)}">Excluir</button>`:''}</div>`;
    abrirModal(`${cabModal('Escolher composição')}<div class="mc"><span class="rot">Enviadas por você</span><div class="fotos prods">${meus.map(f=>item(f.id,f.src,f.rotulo,1)).join('')||'<p>Nenhuma ainda. Envie um PNG ou WebP com fundo transparente.</p>'}</div><span class="rot">Da MONO</span><div class="fotos prods">${PRODUTOS().map(([k,n])=>item(k,Mono.srcProduto(k),n)).join('')}</div></div><div class="mp"><input type="file" id="arqProd" accept="image/png,image/webp,image/jpeg" multiple hidden><button class="bt" id="env">Enviar composição</button></div>`);
    $$('.prods [data-id]',modal).forEach(b=>b.onclick=()=>{modal.close();cb(b.dataset.id)});
    $$('[data-del]',modal).forEach(b=>b.onclick=async()=>{
      const k=b.dataset.del,n=est.posts.filter(p=>p.slides.some(s=>s.objeto===k)).length;
      if(n)return avisar(`Em uso em ${n} ${n===1?'conteúdo':'conteúdos'}. Troque a composição lá antes de excluir.`);
      if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Confirmar exclusão';return}
      minhas=minhas.filter(f=>f.id!==k);const ok=await gravar('fotos',minhas);des();avisar(ok?'Composição excluída':FALHAS[falha])});
    $('#env').onclick=()=>$('#arqProd').click();
    $('#arqProd').onchange=async e=>{
      let n=0,opacas=0;for(const a of [...e.target.files]){try{const r=await lerComposicao(a);if(r.opaca)opacas++;minhas.unshift({id:'minha-'+uid(),rotulo:a.name.replace(/\.[^.]+$/,''),tipo:'produto',cor:'',produto:'',src:r.src,mini:r.mini});n++}catch(x){avisar(`Não consegui abrir ${a.name}. Use PNG ou WebP.`)}}
      if(!n)return;const ok=await gravar('fotos',minhas);des();avisar(!ok?FALHAS[falha]:opacas?'Adicionada, mas a imagem tem fundo. Para o círculo aparecer, exporte com fundo transparente.':n===1?'Composição adicionada':`${n} composições adicionadas`)};
  };des();
}
/* mantém a transparência e corta as bordas vazias */
async function lerComposicao(a){
  const b=await createImageBitmap(a,{imageOrientation:'from-image'}),k=Math.min(1,2000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);
  const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data;let l=c.width,t=c.height,r=-1,f=-1,vaz=0;
  for(let n=3,p=0;n<d.length;n+=4,p++){if(d[n]<10){vaz++;continue}const u=p%c.width,v=p/c.width|0;if(u<l)l=u;if(u>r)r=u;if(v<t)t=v;if(v>f)f=v}
  if(r<0)throw 0;const rec=(mx)=>{const w=r-l+1,h=f-t+1,e=Math.min(1,mx/Math.max(w,h)),o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*e));o.height=Math.max(1,Math.round(h*e));o.getContext('2d').drawImage(c,l,t,w,h,0,0,o.width,o.height);return o.toDataURL('image/webp',.92)};
  return{src:rec(1600),mini:rec(220),opaca:vaz<d.length/4*.02};
}

/* ── cores cadastradas ── */
const IMG64=/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/;
const nomeUsado=n=>[...Mono.lista('Natureshell'),...Mono.lista('Lith')].some(c=>c.toLowerCase()===n.toLowerCase());
async function gravarCores(){Mono.setExtras(cores);return gravar('cores',cores)}
async function lerImagem(a,max,tipo){const b=await createImageBitmap(a,{imageOrientation:'from-image'}),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;const x=c.getContext('2d');x.drawImage(b,0,0,c.width,c.height);const p=document.createElement('canvas');p.width=p.height=1;const y=p.getContext('2d');y.drawImage(c,0,0,1,1);const d=y.getImageData(0,0,1,1).data,m=document.createElement('canvas');m.width=180;m.height=225;const e=Math.max(180/b.width,225/b.height);m.getContext('2d').drawImage(b,(180-b.width*e)/2,(225-b.height*e)/2,b.width*e,b.height*e);
  return{src:c.toDataURL(tipo||'image/jpeg',.86),mini:m.toDataURL('image/jpeg',.75),hex:'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('')}}
function novaCor(){
  abrirModal(`${cabModal('Nova cor ou textura')}<div class="mc"><div class="campo linha2"><div><label class="rot" for="cl">Linha</label><select id="cl"><option>Lith</option><option>Natureshell</option></select></div><div><label class="rot" for="cn">Nome</label><input id="cn" type="text" maxlength="24" placeholder="Como aparece na arte"></div></div>
  <div class="campo"><label for="ctc">Nome técnico (opcional)</label><input id="ctc" type="text" maxlength="40" placeholder="Ex.: Ripple Board"></div>
  <div class="campo"><label for="cx">Imagem da textura</label><input id="cx" type="file" accept="image/*"><p class="dica">A superfície de frente, sem texto. Quanto maior, melhor.</p></div>
  <div class="campo" id="cdb"><label for="cd">Lâmina dobrada em PNG sem fundo (opcional)</label><input id="cd" type="file" accept="image/png,image/webp"><p class="dica">No mesmo enquadramento de Travertino-1.png. Sem ela, o layout usa a textura.</p></div>
  <div class="campo"><label for="cf">Fotos de ambiente (opcional)</label><input id="cf" type="file" accept="image/*" multiple></div></div><div class="mp"><button class="bt sec" data-fechar>Cancelar</button><button class="bt" id="cs">Adicionar cor</button></div>`,true);
  $('#cl').onchange=e=>$('#cdb').hidden=e.target.value!=='Lith';
  $('#cs').onclick=async()=>{
    const n=$('#cn').value.trim(),l=$('#cl').value,a=$('#cx').files[0];
    if(!n){$('#cn').focus();return avisar('Escreva o nome da cor')}if(nomeUsado(n))return avisar('Já existe uma cor com esse nome');if(!a)return avisar('Escolha a imagem da textura');
    $('#cs').disabled=true;
    try{const t=await lerImagem(a,1600);let d='';const fd=l==='Lith'&&$('#cd').files[0];
      if(fd){const b=await createImageBitmap(fd),c=document.createElement('canvas');c.width=1535;c.height=1024;const x=c.getContext('2d');x.translate(0,1024);x.rotate(-Math.PI/2);x.drawImage(b,0,0,1024,1535);d=c.toDataURL('image/webp',.88)}
      const fs=[];for(const f of $('#cf').files){const i=await lerImagem(f,1920);fs.push({id:'minha-'+uid(),rotulo:f.name.replace(/\.[^.]+$/,''),tipo:'minha',cor:n,produto:l==='Lith'?'lith':'',src:i.src,mini:i.mini})}
      cores.push({nome:n,linha:l,tec:$('#ctc').value.trim(),textura:t.src,dobra:d,hex:t.hex});minhas.unshift(...fs);
      const ok=await gravarCores()&&(!fs.length||await gravar('fotos',minhas));modal.close();referencias();avisar(ok?`${n} adicionada. O carrossel dela já está em Ideias.`:FALHAS[falha])
    }catch(e){avisar('Não consegui abrir uma das imagens. Use JPG ou PNG.');$('#cs').disabled=false}};
}

/* ── exportação ── */
const tab=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc=u=>{let c=~0;for(let i=0;i<u.length;i++)c=tab[(c^u[i])&255]^(c>>>8);return~c>>>0};
function zip(arqs){const en=new TextEncoder(),ps=[],dir=[];let off=0;
  for(const[n,u]of arqs){const nb=en.encode(n),k=crc(u),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,0x21,true);h.setUint32(14,k,true);h.setUint32(18,u.length,true);h.setUint32(22,u.length,true);h.setUint16(26,nb.length,true);ps.push(h.buffer,nb,u);
    const d=new DataView(new ArrayBuffer(46));d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,0x21,true);d.setUint32(16,k,true);d.setUint32(20,u.length,true);d.setUint32(24,u.length,true);d.setUint16(28,nb.length,true);d.setUint32(42,off,true);dir.push(d.buffer,nb);off+=30+nb.length+u.length}
  const ds=dir.reduce((a,b)=>a+b.byteLength,0),f=new DataView(new ArrayBuffer(22));f.setUint32(0,0x06054b50,true);f.setUint16(8,arqs.length,true);f.setUint16(10,arqs.length,true);f.setUint32(12,ds,true);f.setUint32(16,off,true);return new Blob([...ps,...dir,f.buffer],{type:'application/zip'})}
async function montarZip(p){const en=new TextEncoder(),a=[];for(let i=0;i<p.slides.length;i++){const r=await Mono.desenhar(p.slides[i],p.formato,1),b=await new Promise(k=>r.canvas.toBlob(k,'image/png'));a.push([`${String(i+1).padStart(2,'0')}.png`,new Uint8Array(await b.arrayBuffer())])}
  a.push(['legenda.txt',en.encode([p.legenda,p.tags].filter(Boolean).join('\n\n'))]);if(p.cenas?.length)a.push(['roteiro.txt',en.encode(roteiro(p))]);return zip(a)}
/* ── pacote para a integração com o Instagram (veja INTEGRACAO.md) ── */
const MIDIA={post:'IMAGE',carrossel:'CAROUSEL',story:'STORIES',reel:'REELS'};
function dadosPacote(p){
  const tipo=p.tipo==='post'||p.tipo==='carrossel'?(p.slides.length>1?'carrossel':'post'):p.tipo,feed=tipo==='post'||tipo==='carrossel';
  const item=([,t,d])=>({titulo:t,detalhe:d}),rev=revisar(p),bloqueios=rev.filter(x=>x[0]==='er').map(item),avisos=rev.filter(x=>x[0]==='av').map(item),bl=(t,d)=>bloqueios.push({titulo:t,detalhe:d});
  if(tipo==='reel')bl('Reel sem vídeo','O Estúdio gera só a capa e o roteiro. O Instagram exige o arquivo de vídeo.');
  if(feed&&p.formato==='9:16')bl('Formato do feed','Post e carrossel precisam do formato Feed 4:5.');
  if(p.status!=='pronto')bl(p.status==='publicado'?'Já publicado':'Não aprovado','Só conteúdo com a situação "Pronto" deve ser publicado.');
  if(!p.data)bl('Sem data','Escolha a data de publicação.');else if(!p.hora)bl('Sem horário','Escolha o horário de publicação.');
  return{versao:1,id:p.id,titulo:p.titulo,tipo,midia:MIDIA[tipo],situacao:p.status,publicarEm:p.data&&p.hora?`${p.data}T${p.hora}:00-03:00`:null,
    legenda:tipo==='story'?'':[p.legenda,p.tags].filter(Boolean).join('\n\n'),orientacao:tipo==='story'?p.legenda:'',roteiro:p.cenas?.length?roteiro(p):'',imagens:[],podePublicar:false,bloqueios,avisos}}
/* devolve {dados, arquivos}: dados vira JSON; arquivos são as artes em JPEG, na ordem do carrossel */
async function pacote(p){
  p=copia(p);const dados=dadosPacote(p),arquivos=[];
  for(const[i,s]of p.slides.entries()){const r=await Mono.desenhar(s,p.formato,1),arquivo=`${String(i+1).padStart(2,'0')}.jpg`,b=await new Promise(k=>r.canvas.toBlob(k,'image/jpeg',.93));
    if(!b)throw Error('JPEG '+arquivo);if(r.excede)dados.bloqueios.push({titulo:'Texto não cabe',detalhe:`Reduza o texto do slide ${i+1}.`});
    dados.imagens.push({arquivo,largura:r.canvas.width,altura:r.canvas.height,bytes:b.size});arquivos.push(new File([b],arquivo,{type:'image/jpeg'}))}
  dados.podePublicar=!dados.bloqueios.length;return{dados,arquivos}}
async function zipPacote(p){const{dados,arquivos}=await pacote(p),a=[['post.json',new TextEncoder().encode(JSON.stringify(dados,null,2))]];for(const f of arquivos)a.push([f.name,new Uint8Array(await f.arrayBuffer())]);return{dados,zip:zip(a)}}
async function exportar(p){
  const er=revisar(p).filter(r=>r[0]==='er');if(er.length)avisar(`Baixado com ${er.length===1?'1 ponto':er.length+' pontos'} a revisar na aba Legenda`);
  const b=$('#bx');b.disabled=true;
  try{if(p.slides.length===1&&!p.cenas?.length){const r=await Mono.desenhar(p.slides[0],p.formato,1);baixar(await new Promise(k=>r.canvas.toBlob(k,'image/png')),slug(p.titulo)+'.png')}else baixar(await montarZip(p),slug(p.titulo)+'.zip')}finally{b.disabled=false}
}

/* ── CALENDÁRIO ── */
function calendario(){
  const a=mesRef.getFullYear(),m=mesRef.getMonth(),ini=new Date(a,m,1-((new Date(a,m,1).getDay()+6)%7)),nome=mesRef.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
  const ult=new Date(a,m+1,0),cel=Math.ceil((((new Date(a,m,1).getDay()+6)%7)+ult.getDate())/7)*7,hoje=iso(new Date());
  const ev=p=>`<button class="ev ${p.status}" draggable="true" data-p="${p.id}">${esc(p.titulo)}<small>${NOMES[p.tipo]}</small></button>`;let h='';
  for(let i=0;i<cel;i++){const d=new Date(ini.getFullYear(),ini.getMonth(),ini.getDate()+i),k=iso(d);
    h+=`<div class="dia ${d.getMonth()!==m?'fora':''} ${k===hoje?'hoje':''}" data-d="${k}"><em>${d.getDate()}</em>${MONO_PUBLICADOS.filter(p=>p.data===k).map(p=>`<a class="ev" href="https://www.instagram.com/mono.brasil/${p.tipo==='reel'?'reel':'p'}/${p.cod}/" target="_blank" rel="noopener">${esc(p.titulo)}<small>No Instagram</small></a>`).join('')}${est.posts.filter(p=>p.data===k).map(ev).join('')}</div>`}
  const sem=est.posts.filter(p=>!p.data);
  tela.innerHTML=`<div class="pag"><div class="cab"><div style="display:flex;align-items:center;gap:8px"><h1 style="min-width:290px">${nome[0].toUpperCase()+nome.slice(1)}</h1><button class="bt sec" id="an">Anterior</button><button class="bt sec" id="pr">Próximo</button></div><button class="bt" id="pre">Montar 4 semanas</button></div>
  <div class="cal"><div><div class="mes">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(d=>`<span>${d}</span>`).join('')}${h}</div><div class="leg"><span><i style="background:rgba(198,182,167,.6)"></i>Rascunho</span><span><i style="background:var(--bronze)"></i>Pronto</span><span><i style="box-shadow:inset 0 0 0 1px var(--bege)"></i>Publicado</span></div></div>
  <div class="semdata" data-d=""><h3>Sem data</h3>${sem.map(ev).join('')||'<p class="dica">Os conteúdos que você criar aparecem aqui. Arraste para um dia.</p>'}</div></div></div>`;
  $('#an').onclick=()=>{mesRef=new Date(a,m-1,1);calendario()};$('#pr').onclick=()=>{mesRef=new Date(a,m+1,1);calendario()};$('#pre').onclick=montar;
  $$('[data-p]').forEach(b=>{b.onclick=()=>abrirPost(est.posts.find(p=>p.id===b.dataset.p));b.ondragstart=e=>{e.dataTransfer.setData('text/plain',b.dataset.p);e.dataTransfer.effectAllowed='move'}});
  $$('[data-d]').forEach(d=>{d.ondragover=e=>{e.preventDefault();d.classList.add('alvo')};d.ondragleave=()=>d.classList.remove('alvo');d.ondrop=e=>{e.preventDefault();const p=est.posts.find(x=>x.id===e.dataTransfer.getData('text/plain'));if(p){p.data=d.dataset.d;salvar()}calendario()}});
}
/* ritmo de maio/2026 (segunda, quarta e sexta), com um reel por semana */
function montar(){
  const h=new Date();h.setDate(h.getDate()+((8-h.getDay())%7||7));
  abrirModal(`${cabModal('Montar 4 semanas')}<div class="mc"><p>Até 12 publicações, às segundas, quartas e sextas, o ritmo que vocês mantiveram em maio. Entra um reel por semana: o de junho teve mais resposta que os posts estáticos. Dias ocupados, Natal e Ano-Novo são pulados, e temas já usados não se repetem.</p><div class="campo"><label for="ini">Começar na semana de</label><input type="date" id="ini" value="${iso(h)}"></div></div><div class="mp"><button class="bt sec" data-fechar>Cancelar</button><button class="bt" id="go">Montar</button></div>`,true);
  $('#go').onclick=()=>{
    const v=$('#ini').value;if(!v)return;let s=deIso(v);s.setDate(s.getDate()-(s.getDay()+6)%7);
    const usados=new Set(est.posts.map(p=>p.ideia)),jan=d=>d.getMonth()===0,fim=new Date(s.getFullYear(),s.getMonth(),s.getDate()+25);
    const livre=ideiasTodas().filter(i=>!usados.has(i.id)&&i.tipo!=='story'&&(i.id!=='marca-janeiro'||jan(s)||jan(fim)));
    const tirar=f=>{const k=livre.findIndex(f);return k<0?null:livre.splice(k,1)[0]};
    const feed=i=>i.tipo!=='reel',seg=['Técnico','Especificação'],sex=['Obra real','Cores','Lith','Marca'];let n=0,prim=null;
    for(let w=0;w<4;w++)[0,2,4].forEach((d,k)=>{
      const dia=new Date(s.getFullYear(),s.getMonth(),s.getDate()+w*7+d),key=iso(dia);if(key<iso(new Date())||/-(12-25|01-01)$/.test(key)||est.posts.some(p=>p.data===key))return;
      const i=(k===0?(jan(dia)&&tirar(i=>i.id==='marca-janeiro'))||tirar(i=>feed(i)&&i.pilar===seg[w%2]):k===1?tirar(i=>!feed(i)):tirar(i=>feed(i)&&i.pilar===sex[w]))||tirar(i=>feed(i)&&i.id!=='marca-janeiro')||tirar(i=>i.id!=='marca-janeiro');
      if(i){criar(i,key);n++;prim=prim||dia}});
    modal.close();mesRef=prim||s;calendario();avisar(n?`${n} publicações no calendário, todas como rascunho`:'Não há temas novos ou dias livres nesse período');
  };
}

/* ── REFERÊNCIAS ── */
function referencias(){
  tela.innerHTML=`<div class="pag"><div class="cab"><div><h1>Base do conteúdo</h1><p>O que já está no ar em @mono.brasil e o que o catálogo permite afirmar.</p></div></div><div class="ref"><div>
  <section><h2>Publicados no Instagram</h2><table><thead><tr><th>Data</th><th>Publicação</th><th style="text-align:right">Curtidas</th><th style="text-align:right">Coment.</th></tr></thead><tbody>${MONO_PUBLICADOS.map(p=>`<tr><td style="white-space:nowrap">${deIso(p.data).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})}</td><td><a href="https://www.instagram.com/mono.brasil/${p.tipo==='reel'?'reel':'p'}/${p.cod}/" target="_blank" rel="noopener">${esc(p.titulo)}</a>${p.tipo==='reel'?' (reel)':''}<div>${esc(p.trecho)}</div>${p.obs?`<div class="obs">${esc(p.obs)}</div>`:''}</td><td class="n">${p.curtidas??'não exibido'}</td><td class="n">${p.coment??'não exibido'}</td></tr>`).join('')}</tbody></table><p class="dica">11 dos 38 posts, os que o perfil mostra sem login. Números lidos em 17/12/2026.</p></section></div>
  <div><section><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h2 style="margin:0">Cores e texturas</h2><button class="bt sec" id="nova">Adicionar cor</button></div>${['Lith','Natureshell'].map(l=>`<span class="rot">${l}</span><div class="cores">${Mono.lista(l).map(n=>{const c=Mono.corDe(n),m=cores.some(x=>x.nome===n);return `<div><img src="${c.textura}" alt=""><b>${esc(n)}</b>${c.tec&&c.tec!==n?`<small>${esc(c.tec)}</small>`:''}${m?`<button class="liso perigo" data-rc="${esc(n)}">Remover</button>`:''}</div>`}).join('')}</div>`).join('')}<p class="dica">Ao adicionar uma cor, ela entra nos layouts, na paleta, nas legendas novas e ganha um carrossel em Ideias.</p></section>
  <section><h2>O que a leitura do perfil mostra</h2><ul class="leitura"><li>O reel de junho teve 25 curtidas e 8 comentários. Os posts estáticos ficaram entre 0 e 5 curtidas.</li><li>De 11 a 29 de maio houve post às segundas, quartas e sextas. Depois, só três publicações no perfil até novembro.</li><li>Há duas vozes: a editorial, para arquitetos, e a direta, para quem reforma ("Comenta EU QUERO"). O estúdio usa as duas.</li><li>A pasta tem fotos e vídeos de quatro obras reais. Eles são a base do pilar Obra real.</li></ul></section>
  <section><h2>O que o catálogo permite afirmar</h2><table><tbody>${MONO_FATOS.map(f=>`<tr><td class="f" style="width:42%">${esc(f[0])}</td><td>${esc(f[1])}</td></tr>`).join('')}</tbody></table><p class="dica">Catálogo 2026 v1.3 e instruções de instalação. As artes de marketplace mostram o forro com 2,9 m, e o catálogo, com 5,8 m: confirme antes de citar o comprimento.</p></section></div></div></div>`;
  $('#nova').onclick=novaCor;
  $$('[data-rc]').forEach(b=>b.onclick=()=>{const n=b.dataset.rc;abrirModal(`${cabModal('Remover '+n+'?')}<div class="mc"><p>A cor sai das opções. Artes que já usam ${esc(n)} passam a mostrar a textura Nogueira.</p></div><div class="mp"><button class="bt sec" data-fechar>Cancelar</button><button class="bt" id="rs">Remover</button></div>`,true);$('#rs').onclick=async()=>{cores=cores.filter(c=>c.nome!==n);await gravarCores();modal.close();referencias()}});
}

/* ── Claude ── */
function contexto(){return `Você escreve para a MONO (@mono.brasil), marca brasileira de superfícies vinílicas para paredes e tetos. Assinatura: Simplicidade, Forma, Espaço.

TOM: português do Brasil, preciso, calmo e visual. Frases curtas. Fala com arquitetos e designers e também com quem está reformando. Sem exageros, emojis ou promessas absolutas. Exemplos já publicados: "Menos fragmentação, mais unidade." / "Durabilidade é construção, não promessa." / "Castanheira é a escolha que sustenta o projeto com presença e discrição."

FATOS (use só estes):
${MONO_FATOS.map(f=>`- ${f[0]}: ${f[1]}`).join('\n')}
- Linha Natureshell: ${juntar(Mono.lista('Natureshell'))}
- Acabamentos da Lith (pedra flexível): ${juntar(Mono.lista('Lith'))}

NUNCA diga: "não mofa" (use "dificulta a proliferação de mofo"), "impermeável", que é madeira, que serve para piso, sol direto ou dentro do box.`}
function pedirClaude(){
  abrirModal(`${cabModal('Pedir conteúdo ao Claude')}<div class="mc"><div class="campo"><label for="tema">Sobre o que é o conteúdo?</label><textarea id="tema" rows="3" placeholder="Ex.: forro vinílico em consultório, para arquitetos"></textarea></div><div class="campo"><label for="qf">Formato</label><select id="qf"><option value="carrossel">Carrossel</option><option value="post">Post</option><option value="reel">Reel</option><option value="story">Story</option></select></div><p>Copie o pedido e cole no Claude. Depois, cole a resposta aqui: ela vira um conteúdo editável com os layouts da MONO.</p><button class="bt" id="cpd">Copiar pedido</button><div class="campo" style="margin:22px 0 0"><label for="resp">Resposta do Claude</label><textarea id="resp" rows="6"></textarea></div></div><div class="mp"><button class="bt sec" data-fechar>Cancelar</button><button class="bt" id="cria">Criar conteúdo</button></div>`,true);
  $('#cpd').onclick=()=>{const t=$('#tema').value.trim();if(!t){$('#tema').focus();return avisar('Escreva o tema primeiro')}
    copiar(`${contexto()}

TAREFA: crie um ${$('#qf').value} sobre: ${t}

Responda somente com um JSON neste formato:
{"titulo":"nome interno","pilar":"um de: ${PILARES.join(', ')}","tipo":"${$('#qf').value}","slides":[{"layout":"...","tema":"...","titulo":"...","texto":"...","foto":"...","seta":true}],"legenda":"...","tags":"#... (até 10, em português)"${$('#qf').value==='reel'?',"cenas":[["0-2s","imagem","fala","texto na tela","arquivo ou Gravar"]]':''}}

LAYOUTS e campos: ${Object.entries(Mono.LAYOUTS).map(([k,v])=>`${k} (${v.campos.join(', ').replace('rotulos','rotulo1, rotulo2')})`).join('; ')}
TEMAS: ${Object.keys(Mono.TEMAS).join(', ')}. CORES: Natureshell ${Mono.lista('Natureshell').join(', ')}; Lith ${Mono.lista('Lith').join(', ')}. Os layouts pedra, dobra e textura são os da Lith; nos slides de Lith, inclua "tipo":"lith".
Títulos com até 45 caracteres e textos com até 140. No texto, "- " no começo da linha cria lista. Em "tabela", cada linha é "Nome: valor". Em "numero", o campo numero tem até 4 caracteres. Em "objeto", use composicao, pilha-ripado, pilha-liso ou pilha-lith. "lancamento" usa os mesmos objetos, com a chamada curta em titulo e o nome do produto em texto. Para esconder o logo, "logo":false. Carrossel: 5 a 8 slides, terminando em "cta".
FOTOS (id: descrição). Só chame de obra real as marcadas como real:
${MONO_FOTOS.map(f=>`${f.id}: ${f.rotulo}${f.cor?', '+f.cor:''} (${f.tipo})`).join('\n')}`,'Pedido copiado. Cole no Claude.')};
  $('#cria').onclick=()=>{try{const t=$('#resp').value,o=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));const p=limpar(o);modal.close();abrirPost(criar(p))}catch(e){avisar('Não encontrei um conteúdo válido. Cole a resposta completa do Claude.')}};
}
/* aceita apenas campos conhecidos */
function limpar(o){
  if(!o||!Array.isArray(o.slides)||!o.slides.length)throw 0;const tx=v=>typeof v==='string'||typeof v==='number'?String(v):'';
  return{id:'',titulo:tx(o.titulo)||'Novo conteúdo',pilar:PILARES.includes(o.pilar)?o.pilar:'Marca',tipo:NOMES[o.tipo]?o.tipo:'carrossel',legenda:tx(o.legenda),tags:Array.isArray(o.tags)?o.tags.map(tx).join(' '):tx(o.tags),nota:tx(o.nota),
   cenas:Array.isArray(o.cenas)?o.cenas.filter(Array.isArray).map(c=>[0,1,2,3,4].map(i=>tx(c[i]))):[],
   slides:o.slides.slice(0,20).map(s=>{const r={layout:Mono.LAYOUTS[s.layout]?s.layout:'texto',tema:Mono.TEMAS[s.tema]?s.tema:'bege'};
    for(const k of['titulo','texto','numero','rotulo1','rotulo2','objeto'])if(s[k]!=null)r[k]=tx(s[k]);
    for(const k of['logo','assina'])if(typeof s[k]==='boolean')r[k]=s[k];if(s.circulo==='sem'||Mono.CIRCULOS[s.circulo])r.circulo=s.circulo;
    if(r.objeto&&!foto(r.objeto)&&!PRODUTOS().some(p=>p[0]===r.objeto))r.objeto='composicao';
    for(const k of['foto','foto2'])if(s[k]!=null)r[k]=foto(tx(s[k]))?tx(s[k]):'obra-sala';
    for(const k of['cor','cor2'])if([...Mono.lista('Natureshell'),...Mono.lista('Lith')].includes(s[k]))r[k]=s[k];
    for(const k of['seta','glifos','ilustrativa'])if(s[k])r[k]=true;if(s.tipo==='lith')r.tipo='lith';if(s.perfil==='liso')r.perfil='liso';
    for(const k of['px','py','zoom','px2','py2','zoom2','ox','oy','escala'])if(Number.isFinite(s[k]))r[k]=s[k];return r})};
}

/* ── cópia e importação ── */
$('#btBackup').onclick=()=>{baixar(new Blob([JSON.stringify({mono:1,posts:est.posts,cores,fotos:minhas})],{type:'application/json'}),`estudio-mono-${iso(new Date())}.json`);avisar('Cópia baixada. Guarde na pasta da equipe.')};
$('#btImportar').onclick=()=>$('#arqJson').click();
$('#arqJson').onchange=async e=>{const a=e.target.files[0];e.target.value='';if(!a)return;try{
  const o=JSON.parse(await a.text());if(!o.mono||!Array.isArray(o.posts))throw 0;
  for(const f of o.fotos||[])if(/^[\w-]+$/.test(f.id||'')&&/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(f.src||'')&&/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(f.mini||'')&&!foto(f.id))minhas.push({id:f.id,rotulo:String(f.rotulo||''),tipo:f.tipo==='produto'?'produto':'minha',cor:String(f.cor||''),produto:['lith','liso','ripado'].includes(f.produto)?f.produto:'',src:f.src,mini:f.mini});
  for(const c of Array.isArray(o.cores)?o.cores:[]){const n=String(c.nome||'').trim();if(n&&IMG64.test(c.textura||'')&&!nomeUsado(n))cores.push({nome:n,linha:c.linha==='Lith'?'Lith':'Natureshell',tec:String(c.tec||''),textura:c.textura,dobra:IMG64.test(c.dobra||'')?c.dobra:'',hex:/^#[0-9a-f]{6}$/i.test(c.hex||'')?c.hex:'#999999'})}
  await gravarCores();
  let n=0;for(const b of o.posts){const p=Object.assign(limpar(b),{id:/^\w+$/.test(b.id||'')?b.id:uid(),ideia:String(b.ideia||''),formato:b.formato==='9:16'?'9:16':'4:5',data:/^\d{4}-\d\d-\d\d$/.test(b.data||'')?b.data:'',hora:/^([01]\d|2[0-3]):[0-5]\d$/.test(b.hora||'')?b.hora:'',status:STATUS[b.status]?b.status:'rascunho'}),k=est.posts.findIndex(x=>x.id===p.id);if(k<0)est.posts.push(p);else est.posts[k]=p;n++}
  const ok=await gravar('fotos',minhas)&&await gravar('cores',cores)&&await gravar('estado',est);ir('calendario');avisar(ok?`${n} conteúdos importados`:FALHAS[falha])}catch(x){avisar('Este arquivo não é uma cópia do Estúdio MONO.')}};

/* ── início ── */
(async()=>{
  $('#marca').innerHTML=MONO_LOGOS.primaria.svg;$('#marca svg').setAttribute('aria-label','MONO');
  try{est=Object.assign(est,await ler('estado')||{});minhas=await ler('fotos')||[];cores=await ler('cores')||[]}catch(e){tela.innerHTML='<p class="carregando">Não consegui carregar o que está salvo. '+(LOCAL?'Confira se o servidor está ligado e recarregue a página.':'Libere o armazenamento deste site no navegador e recarregue a página.')+'</p>';return}
  pronto=true;Mono.setExtras(cores);
  await Mono.fontes();ir('ideias');
  /* porta de entrada da integração com o Instagram: INTEGRACAO.md */
  window.MonoIntegracao={listar:()=>est.posts.map(dadosPacote),pacote:id=>{const p=est.posts.find(x=>x.id===id);return p?pacote(p):Promise.reject(Error('Conteúdo não encontrado: '+id))},
    marcarPublicado:async id=>{const p=est.posts.find(x=>x.id===id);if(!p)throw Error('Conteúdo não encontrado: '+id);p.status='publicado';if(!await gravar('estado',est))throw Error(FALHAS[falha]);if(aba==='calendario'||aba==='estudio')ir(aba)}};
  window.__estudio={est:()=>est,revisar,criar,montarZip,abrirPost,ir,limpar};
})();
})();
