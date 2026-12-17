/* Banco de conteúdo da MONO.
   Fatos: Catálogo 2026 v1.3 e "instruções catalogo.pdf". Lith: Catálogo 2026 v1.2.
   Tom: legendas publicadas em @mono.brasil. Para editar ou criar ideias, siga o padrão abaixo. */
(function(){
const T={
  cor:'#arquitetura #designdeinteriores #revestimentovinilico #projetodeinteriores #acabamentos #arquiteturabrasil #materialidade #interiores',
  forro:'#forrovinilico #forropvc #arquitetura #designdeinteriores #reforma #acabamentos #projetodeinteriores #arquiteturabrasil',
  ripado:'#painelripado #ripadovinilico #arquitetura #designdeinteriores #revestimento #acabamentos #projetodeinteriores #arquiteturabrasil',
  tec:'#especificacaotecnica #arquitetura #revestimentovinilico #forropvc #acabamentos #obra #arquitetos #designdeinteriores',
  obra:'#obrareal #reforma #forrovinilico #antesedepois #arquitetura #forropvc #designdeinteriores #acabamentos',
  lith:'#pedraflexivel #arquitetura #revestimento #materialidade #designdeinteriores #acabamentos #projetodeinteriores'};
const CAT='Baixe nosso catálogo no link da bio.';
const CTA={layout:'cta',tema:'pessego',titulo:'Solicite seu orçamento',texto:'www.monobr.com'};
const CTAC={layout:'cta',tema:'bronze',titulo:'Baixe nosso catálogo',texto:'Link na bio'};
const I=[];
const add=(id,pilar,tipo,titulo,slides,legenda,tags,extra)=>I.push(Object.assign({id,pilar,tipo,titulo,slides,legenda,tags},extra||{}));

/* ───────── CORES ───────── */
[
 ['Nogueira','ripado-nogueira-sala','ripado-nogueira-quarto','liso-nogueira-sofa','Profundidade sem peso.','A cor mais fechada da paleta, levemente acinzentada. Ancora o ambiente e deixa o mobiliário conduzir.',
  'Nogueira é a cor para quando o projeto pede base.\n\nO tom fechado e levemente acinzentado dá profundidade à superfície, e a textura aparece conforme a luz muda ao longo do dia. No ripado, cria cadência. No liso, vira plano contínuo.\n\nEla organiza o espaço sem disputar atenção com ele.'],
 ['Cedro','ripado-cedro-volume','ripado-cedro-lareira','par-cedro-liso','Calor que conduz o olhar.','Tom alaranjado e vivo, com veio marcado. Funciona bem ao lado de concreto, pedra e tecidos neutros.',
  'Cedro é presença.\n\nO tom quente e o veio marcado conduzem o olhar, principalmente ao lado de materiais frios como concreto e pedra. O contraste dá ritmo ao ambiente sem exigir outros elementos.\n\nUma superfície basta para definir a temperatura do projeto.'],
 ['Freijó','ripado-freijo-living','obra-depois','obra-canto','Equilíbrio entre claro e quente.','Tom dourado médio, que conversa com piso, marcenaria e o verde do jardim.',
  'Freijó é o meio do caminho que resolve muita coisa.\n\nNem claro demais, nem escuro demais. O tom dourado conversa com marcenaria, piso e vegetação, e mantém a leitura contínua entre parede e teto.\n\nAs duas últimas fotos são de obra real, com forro liso instalado em residência.'],
 ['Carvalho','ripado-carvalho-porta','ripado-carvalho-puff','liso-carvalho-galeria','Luz que fica no ambiente.','O tom mais claro da paleta. Amplia a leitura do espaço e mantém a textura visível.',
  'Carvalho trabalha a favor da luz.\n\nÉ o tom mais claro da paleta Natureshell. Amplia a leitura do espaço e mantém o veio visível mesmo em ambientes muito iluminados.\n\nClareza na superfície, continuidade no projeto.'],
 ['Castanheira','ripado-castanheira-sala','obra-restaurante-1','obra-restaurante-2','Presença com discrição.','Marrom avermelhado e encorpado. Aquece áreas amplas e aceita bem a luz embutida.',
  'Castanheira aquece sem pesar.\n\nO marrom avermelhado dá corpo a áreas amplas e recebe bem a luz embutida, como no restaurante das duas últimas fotos, com forro liso instalado.\n\nA escolha que sustenta o projeto com presença e discrição.']
].forEach(([c,f1,f2,f3,frase,desc,leg])=>{
  add('cor-'+c.normalize('NFD').replace(/[^a-z]/gi,'').toLowerCase(),'Cores','carrossel','Cor em foco: '+c,[
   {layout:'faixas',tema:'creme',titulo:c,cor:c,texto:'**'+frase+'**',seta:true},
   {layout:'moldura',tema:'creme',foto:f1},
   {layout:'moldura',tema:'creme',foto:f2},
   {layout:'moldura',tema:'creme',foto:f3},
   {layout:'texto',tema:'bege',titulo:frase,texto:desc,seta:true},
   {layout:'tabela',tema:'bronze',titulo:'Natureshell '+c,texto:'Ripado: 160 x 22 x 2900 mm\nLiso: 200 x 8 x 5800 mm\nAcabamento: Verniz fosco\nEncaixe: Macho e fêmea\nUso: Paredes e tetos'},
   CTA],leg+'\n\n'+CAT,T.cor,{cor:c});
});
add('cores-paleta','Cores','post','Cinco cores, uma paleta',[
 {layout:'paleta',tema:'creme',titulo:'Cinco cores. Uma só linguagem.',texto:'Disponíveis no ripado e no liso.'}],
 'Carvalho, Freijó, Cedro, Castanheira e Nogueira.\n\nA paleta Natureshell é a mesma no ripado e no forro liso. Isso permite levar um único tom da parede ao teto, ou combinar dois deles sem perder unidade.\n\nQual dessas cores entra no seu próximo projeto?',T.cor);
add('cores-carrossel-ripado','Cores','carrossel','Ripado nas cinco cores',[
 {layout:'painel',tema:'bronze',titulo:'Um perfil. Cinco leituras do espaço.',foto:'ripado-nogueira-quarto'},
 {layout:'cor',tema:'bege',titulo:'Carvalho',cor:'Carvalho',foto:'ripado-carvalho-porta'},
 {layout:'cor',tema:'bege',titulo:'Freijó',cor:'Freijó',foto:'ripado-freijo-living'},
 {layout:'cor',tema:'bege',titulo:'Cedro',cor:'Cedro',foto:'ripado-cedro-volume'},
 {layout:'cor',tema:'bege',titulo:'Castanheira',cor:'Castanheira',foto:'ripado-castanheira-sala'},
 {layout:'cor',tema:'bege',titulo:'Nogueira',cor:'Nogueira',foto:'ripado-nogueira-sala'},CTA],
 'O perfil é o mesmo. O que muda é a temperatura do ambiente.\n\nDo Carvalho, mais claro, à Nogueira, mais fechada, cada cor altera a forma como a luz desenha a sombra entre as ripas.\n\nArraste e compare. Depois conte qual delas conversa com o seu projeto.',T.ripado);

/* ───────── ESPECIFICAÇÃO ───────── */
add('esp-ripado-liso','Especificação','carrossel','Ripado ou liso: o mesmo ambiente',[
 {layout:'pergunta',tema:'bronze',titulo:'Ripado\nou liso?',texto:'O mesmo ambiente, duas leituras.',glifos:true,seta:true},
 {layout:'duo',tema:'bege',foto:'par-cedro-ripado',foto2:'par-cedro-liso',rotulo1:'Ripado',rotulo2:'Liso',glifos:true},
 {layout:'duo',tema:'creme',foto:'par-jantar-ripado',foto2:'par-jantar-liso',rotulo1:'Ripado',rotulo2:'Liso',glifos:true},
 {layout:'duo',tema:'bege',foto:'par-varanda-ripado',foto2:'par-varanda-liso',rotulo1:'Ripado',rotulo2:'Liso',glifos:true},
 {layout:'tabela',tema:'bronze',titulo:'Em resumo',texto:'Ripado: Ritmo e sombra\nLiso: Continuidade e calma\nCores: As mesmas cinco'},CTA],
 'O ripado traz ritmo. O liso traz continuidade.\n\nNas imagens, o ambiente é o mesmo e só o revestimento muda. Repare em como a sombra entre as ripas puxa o olhar para a parede, enquanto a superfície lisa deixa o mobiliário aparecer.\n\nAntes de escolher, pergunte: essa superfície deve ser protagonista ou base?\n\nResponda nos comentários: ripado ou liso?',T.cor);
add('esp-teto-parede','Especificação','carrossel','Parede e teto na mesma cor',[
 {layout:'foto',titulo:'E se a parede não terminasse no teto?',foto:'casa-lareira',seta:true},
 {layout:'texto',tema:'bege',titulo:'Um tom, dois planos',texto:'Ripado na parede, liso no teto. A mesma cor conecta os dois e o ambiente passa a ser lido como um só volume.',seta:true},
 {layout:'moldura',tema:'creme',foto:'living-teto-quente'},
 {layout:'texto',tema:'bege',titulo:'Quando usar',texto:'- Ambientes integrados, para dar unidade\n- Pés-direitos altos, para aproximar\n- Corredores, para conduzir o percurso',seta:true},CTAC],
 'Parede e teto costumam ser decididos separadamente. O espaço sente.\n\nComo a paleta Natureshell é a mesma no ripado e no liso, dá para levar um único tom de um plano ao outro e trabalhar só a textura.\n\nMenos fragmentação, mais unidade.\n\n'+CAT,T.cor);
add('esp-amostra','Especificação','post','Veja a amostra na luz do projeto',[
 {layout:'objeto',tema:'creme',titulo:'A cor muda com a luz. Veja antes.',texto:'Avalie a amostra no ambiente, de dia e à noite, antes de especificar.',objeto:'composicao'}],
 'A mesma cor não é a mesma às 9h e às 19h.\n\nLuz natural, luz quente, reflexo do piso: tudo altera a leitura da superfície. Por isso vale avaliar a amostra no próprio ambiente, encostada na parede ou junto ao teto, em horários diferentes.\n\nA textura precisa convencer de perto.\n\nPeça sua amostra pelo link da bio.',T.tec);
add('esp-checklist','Especificação','carrossel','Checklist antes de especificar forro',[
 {layout:'capa',tema:'bege',titulo:'Checklist do forro vinílico',texto:'5 perguntas antes de especificar',cor:'Cedro',cor2:'Nogueira',seta:true},
 {layout:'texto',tema:'bege',titulo:'1. A área é coberta?',texto:'O produto é para ambientes internos ou externos protegidos. Exposição solar direta não é indicada.',seta:true},
 {layout:'texto',tema:'bege',titulo:'2. O teto passa de 45 °C?',texto:'Confira telhado metálico, pouco desvão e reflexo de piscina ou vidro espelhado.',seta:true},
 {layout:'texto',tema:'bege',titulo:'3. Há 50 cm até a telha?',texto:'Com menos que isso, use perfis metálicos e manta térmica sobre o forro.',seta:true},
 {layout:'texto',tema:'bege',titulo:'4. Qual o sentido das réguas?',texto:'Ele conduz o olhar de quem entra e define a quantidade de recortes.',seta:true},
 {layout:'texto',tema:'bege',titulo:'5. Onde ficam luz e arremates?',texto:'Marque luminárias, encontros e emendas antes de começar. O acabamento depende disso.',seta:true},CTAC],
 'Salve para a próxima especificação.\n\nForro vinílico resolve muita coisa, desde que o ambiente seja avaliado antes. Cobertura, temperatura, distância até a telha, sentido das réguas e posição da luz são cinco respostas que evitam retrabalho.\n\nFicou com dúvida em alguma delas? Chame nosso suporte técnico no direct.',T.tec);
add('esp-sentido','Especificação','post','O sentido das réguas muda o ambiente',[
 {layout:'foto',titulo:'Para onde as réguas apontam?',texto:'O sentido da instalação conduz o olhar.',foto:'sala-mesa-longa'}],
 'O forro tem direção.\n\nRéguas no sentido do comprimento alongam o ambiente. No sentido da largura, equilibram salas estreitas. Apontadas para a janela, levam o olhar para fora.\n\nUma decisão simples, que muda o resultado. Defina antes de a obra começar.',T.forro);

/* ───────── TÉCNICO ───────── */
add('tec-camadas','Técnico','carrossel','Do que é feito o Natureshell',[
 {layout:'pergunta',tema:'bronze',titulo:'O que há por trás da textura?',texto:'As camadas do Natureshell',seta:true},
 {layout:'camadas',tema:'bege',titulo:'Camada a camada',cor:'Freijó',seta:true},
 {layout:'texto',tema:'bege',titulo:'Base em PVC',texto:'Leve e estável. Contribui para a resistência à umidade e mantém a forma da régua.',seta:true},
 {layout:'texto',tema:'bege',titulo:'Impressão digital',texto:'O desenho varia de uma placa para outra de propósito, para o conjunto parecer mais natural.',seta:true},
 {layout:'texto',tema:'bege',titulo:'Verniz fosco',texto:'Protege a impressão e evita brilho excessivo sob a luz.',seta:true},CTAC],
 'O desempenho começa na composição.\n\nO Natureshell parte de uma base em PVC, recebe primer, impressão digital e, por fim, uma camada de proteção em verniz fosco. Cada etapa tem uma função: estabilidade, aderência, textura e proteção.\n\nEntender o material é parte do projeto. '+CAT,T.tec);
add('tec-mofo','Técnico','carrossel','Umidade e mofo: o que é verdade',[
 {layout:'capa',tema:'bege',titulo:'Umidade e mofo, sem mito',texto:'O que o PVC resolve e o que depende da obra',cor:'Castanheira',cor2:'Carvalho',seta:true},
 {layout:'texto',tema:'bege',titulo:'O que o material faz',texto:'- Resiste à umidade\n- Dificulta a proliferação de mofo\n- Mantém estabilidade dimensional',seta:true},
 {layout:'texto',tema:'bege',titulo:'O que ele não faz',texto:'- Não corrige infiltração\n- Não substitui ventilação\n- Não deve ir dentro do box',seta:true},
 {layout:'texto',tema:'bronze',titulo:'Primeiro a causa, depois o acabamento',texto:'Resolva goteira e infiltração antes de fechar o forro.',seta:true},CTAC],
 'O PVC resiste à umidade e dificulta a proliferação de mofo. Isso é do material.\n\nMas nenhum forro corrige infiltração. Se há goteira ou parede úmida, resolva a causa antes de fechar o teto. Em banheiro, use fora do box e cuide da ventilação.\n\nDurabilidade é construção, não promessa.\n\nSalve para consultar na obra.',T.tec);
add('tec-limpeza','Técnico','post','Como limpar',[
 {layout:'texto',tema:'bege',titulo:'Como limpar o Natureshell',texto:'- Pano úmido\n- Solução de água e álcool a 50%\n- Nada de abrasivos'}],
 'Pano úmido. É quase só isso.\n\nPara a limpeza do Natureshell, use um pano umedecido em solução de água e álcool a 50%. Evite esponja abrasiva, que pode riscar o verniz.\n\nManutenção simples também é critério de projeto.\n\nSalve e envie para quem vai cuidar do espaço depois da obra.',T.tec);
add('tec-fogo','Técnico','post','Classe IIA - d0: o que significa',[
 {layout:'numero',tema:'creme',titulo:'Classe',numero:'IIA',texto:'**Reação ao fogo, d0.** A melhor classificação entre os materiais combustíveis.'}],
 'Classe IIA - d0. Vale saber ler essa informação.\n\nEla indica como o material reage ao fogo. A classe IIA é a melhor entre os materiais combustíveis, e o d0 se refere à ausência de gotejamento em chamas no ensaio.\n\nSe o seu projeto é comercial, confirme a exigência do Corpo de Bombeiros do seu estado. Precisa da documentação? Chame no direct.',T.tec,{nota:'O catálogo informa "Classe IIA - d0" e "melhor classificação em relação a materiais combustíveis". A explicação do d0 vem da definição geral de ensaio, não do catálogo: confirme com o responsável técnico.'});
add('tec-variacao','Técnico','post','As placas são diferentes de propósito',[
 {layout:'faixas',tema:'creme',titulo:'De propósito',cor:'Carvalho',texto:'**Cada placa tem um desenho.** Assim o conjunto parece mais natural.'}],
 'As placas têm desenhos diferentes. É intencional.\n\nO desenho varia entre as réguas para que a superfície fique mais natural. Também pode haver diferença de tonalidade entre lotes, por causa do processo de fabricação.\n\nDica de obra: compre a quantidade total de uma vez e abra as caixas para distribuir as placas antes de instalar.',T.tec);
add('tec-onde-usar','Técnico','carrossel','Onde usar (e onde não usar)',[
 {layout:'pergunta',tema:'bronze',titulo:'Onde usar vinílico?',texto:'E onde é melhor evitar',seta:true},
 {layout:'texto',tema:'bege',titulo:'Pode usar',texto:'- Salas, quartos e corredores\n- Cozinhas e banheiros, fora do box\n- Lojas, restaurantes e escritórios\n- Varandas cobertas',seta:true},
 {layout:'texto',tema:'bronze',titulo:'Evite',texto:'- Dentro do box\n- Sol direto\n- Áreas descobertas\n- Locais acima de 45 °C',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-vao',texto:'Residência com forro liso Freijó'},CTAC],
 'Um bom material no lugar errado vira problema.\n\nO Natureshell é indicado para paredes e tetos em áreas internas ou externas protegidas. Fica de fora do box, do sol direto e de locais que passem de 45 °C, o que inclui reflexo de piscina e de vidro espelhado.\n\nNa dúvida, mande uma foto do ambiente no direct.',T.tec);
add('tec-instalacao','Técnico','carrossel','Instalação em 6 passos',[
 {layout:'foto',titulo:'Forro vinílico em 6 passos',foto:'obra-encaixe',seta:true},
 {layout:'texto',tema:'bege',titulo:'1. Marque a altura',texto:'Em todas as paredes. Corte os arremates a 45° nas pontas.',seta:true},
 {layout:'texto',tema:'bege',titulo:'2. Fixe os arremates',texto:'Buchas e parafusos a cada 40 cm.',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-estrutura',texto:'**3. Monte a estrutura.** Primeiro perfil a 20 cm da parede, os demais a cada 40 cm.',seta:true},
 {layout:'texto',tema:'bege',titulo:'4. Encaixe a primeira placa',texto:'Face aparente para baixo, lado macho voltado para o arremate.',seta:true},
 {layout:'texto',tema:'bege',titulo:'5. Siga placa a placa',texto:'Macho na fêmea, com parafuso na estrutura. Recorte a última na largura exata.',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-depois',texto:'**6. Pronto.** Sem massa e sem pintura.'},CTAC],
 'Do telhado aparente ao forro pronto, em seis passos.\n\nMarcar a altura, fixar os arremates, montar a estrutura, encaixar a primeira placa, seguir uma a uma e recortar a última. As medidas do carrossel são para ambientes internos e estão nas nossas instruções de instalação.\n\nSalve e envie para quem vai instalar. Dúvidas de obra, chame o suporte técnico no direct.',T.obra);
add('tec-inspecao','Técnico','post','Confira antes de instalar',[
 {layout:'texto',tema:'bronze',titulo:'Antes de instalar, confira',texto:'- Riscos na superfície\n- Falhas na impressão\n- Placas quebradas ou empenadas\n- Sequência das placas, na aba inferior'}],
 'Cinco minutos de conferência evitam uma tarde de retrabalho.\n\nNo recebimento, verifique riscos, falhas de impressão, quebras e empenos. Encontrou algo? Avise antes de instalar: avarias precisam ser identificadas no recebimento para ter cobertura da garantia.\n\nSalve e mande para quem vai receber o material na obra.',T.tec);
add('tec-quantidade','Técnico','post','Quantas réguas para 20 m²?',[
 {layout:'numero',tema:'creme',titulo:'20 m² pedem',numero:'44',texto:'**réguas de ripado.** Cada uma cobre cerca de 0,46 m².'}],
 'A conta é simples.\n\nCada régua do ripado tem 16 cm por 2,90 m, o que dá cerca de 0,46 m². Para 20 m², são 44 réguas, sem contar perdas.\n\nAcrescente uma margem para recortes, que varia conforme o desenho do ambiente.\n\nMande as medidas no direct e calculamos para você.',T.ripado,{nota:'Cálculo pela medida nominal do catálogo (160 x 2900 mm): 20 ÷ 0,464 = 43,1, arredondado para 44. Se a largura útil após o encaixe for menor, ajuste.'});

/* ───────── OBRA REAL ───────── */
add('obra-antes-depois','Obra real','carrossel','Antes e depois: forro Freijó em residência',[
 {layout:'duo',tema:'creme',foto:'obra-antes',foto2:'obra-depois',rotulo1:'Antes',rotulo2:'Depois'},
 {layout:'texto',tema:'bege',titulo:'O ponto de partida',texto:'Telhado aparente, vigas e tubulação à vista. O teto disputava atenção com o jardim.',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-estrutura',texto:'Estrutura em perfis metálicos',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-encaixe',texto:'Encaixe macho e fêmea, régua a régua',seta:true},
 {layout:'foto',titulo:'O teto virou continuidade.',texto:'Natureshell liso, cor Freijó',foto:'obra-canto'},CTA],
 'O mesmo ambiente, outra leitura.\n\nAntes, telhado aparente e instalações à vista. Depois, forro vinílico liso na cor Freijó, com réguas encaixadas sobre estrutura metálica e acompanhando a inclinação da cobertura.\n\nSem massa, sem pintura e com o jardim de volta ao centro da sala.\n\nComente EU QUERO e chamamos você no direct.',T.obra,{nota:'Confirme a autorização do cliente para publicar imagens da residência.'});
add('obra-restaurante','Obra real','carrossel','Restaurante com forro Castanheira',[
 {layout:'foto',titulo:'Casa cheia, teto em silêncio.',texto:'Natureshell liso, cor Castanheira',foto:'obra-restaurante-1',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-restaurante-2'},
 {layout:'texto',tema:'bege',titulo:'Por que forro liso aqui',texto:'- Plano contínuo em área ampla\n- Base limpa para spots e perfil de luz\n- Limpeza com pano úmido',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-restaurante-3'},CTA],
 'Em um restaurante, muita coisa disputa atenção. O teto não precisa ser uma delas.\n\nO forro liso na cor Castanheira cobre a área ampla com um plano contínuo, aquece o salão e recebe a luz embutida sem interrupção visual.\n\nObra real, em funcionamento.\n\nTem um projeto comercial? Peça seu orçamento pelo link da bio.',T.obra.replace('#antesedepois ','')+' #arquiteturacomercial',{nota:'Há pessoas ao fundo nas fotos. O enquadramento padrão prioriza o teto: mantenha assim. Confirme a autorização do restaurante.'});
add('obra-ripado-teto','Obra real','carrossel','Ripado no teto, direto da obra',[
 {layout:'foto',titulo:'Ripado também é teto.',texto:'Direto da obra, cor Freijó',foto:'obra-ripado-1',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-ripado-2',texto:'A sombra entre as ripas muda com a luz',seta:true},
 {layout:'moldura',tema:'creme',foto:'obra-ripado-3',texto:'Encontro com a esquadria',seta:true},CTA],
 'A maioria pensa em ripado na parede. No teto, ele ganha outra função.\n\nA luz que entra pela lateral desenha a sombra entre as ripas e dá profundidade a um plano que costuma passar despercebido.\n\nImagens de obra em andamento, com ripado Freijó.\n\nParede ou teto: onde você usaria?',T.ripado+' #obrareal');
add('obra-detalhe','Obra real','post','O encontro com a janela',[
 {layout:'foto',titulo:'O acabamento se prova no encontro.',texto:'Forro liso Freijó, residência',foto:'obra-jardim'}],
 'Forro bonito de longe é fácil. O teste está no encontro com a janela, na quina, no arremate.\n\nNesta residência, as réguas acompanham a inclinação do telhado e terminam rente à estrutura, sem interromper a vista.\n\nDetalhe bem resolvido deixa o resto aparecer.\n\nVeja mais no catálogo, pelo link da bio.',T.obra.replace('#antesedepois ',''));

/* ───────── MARCA ───────── */
add('marca-manifesto','Marca','carrossel','Superfície não é decisão de última hora',[
 {layout:'pergunta',tema:'bronze',titulo:'Por que o revestimento fica por último?',seta:true},
 {layout:'texto',tema:'bege',titulo:'Secundário até quando?',texto:'Por muito tempo, forros e revestimentos foram escolhidos no final do processo, com pouca atenção à textura e ao impacto no espaço.',seta:true},
 {layout:'texto',tema:'bege',titulo:'Aqui, a ordem muda',texto:'- A textura precisa convencer de perto\n- A cor precisa se manter sob diferentes luzes\n- O material precisa facilitar o dia a dia',seta:true},
 {layout:'cta',tema:'creme',titulo:'Simplicidade\nForma\nEspaço',texto:'@mono.brasil'}],
 'A maior superfície do ambiente costuma ser a última decisão do projeto.\n\nA MONO nasceu de observar isso na prática. Cada superfície é pensada a partir do uso, da instalação e da permanência no tempo.\n\nSem excessos e sem promessas vazias. Buscamos consistência.\n\nEm que etapa você define o revestimento?',T.cor);
add('marca-essencia','Marca','post','Simplicidade, forma, espaço',[
 {layout:'objeto',tema:'creme',titulo:'Menos ruído visual. Mais textura e precisão.',texto:'Natureshell ripado e liso, em cinco cores.',objeto:'pilha-ripado'}],
 'Simplicidade. Forma. Espaço.\n\nTrês palavras que orientam cada superfície da MONO. O material resolve, a textura aparece e o ambiente respira.\n\nConheça a linha completa no catálogo, pelo link da bio.',T.cor);
add('marca-janeiro','Marca','carrossel','Reforma de começo de ano',[
 {layout:'foto',titulo:'Ano novo, teto novo.',texto:'A reforma que começa por cima',foto:'obra-sala',seta:true},
 {layout:'texto',tema:'bege',titulo:'Por que começar pelo teto',texto:'- Sem massa e sem pintura\n- Réguas leves, de encaixe\n- Esconde fiação e tubulação',seta:true},
 {layout:'duo',tema:'creme',foto:'obra-antes',foto2:'obra-depois',rotulo1:'Antes',rotulo2:'Depois'},CTA],
 'Se a reforma está na lista deste ano, olhe para cima.\n\nO forro vinílico dispensa massa e pintura, esconde fiação e tubulação e muda a percepção do ambiente inteiro. O antes e depois é de uma residência real.\n\nMande as medidas no direct e receba seu orçamento.',T.obra);

/* ───────── REELS ───────── cena: [tempo, imagem, fala, texto na tela, arquivo] */
const VM='Montagem - Freijó - Residencial Sônia/',VI=VM+'Fotos do iCloud de Matheus Goularte/',VO='FOTOS OBRA/',VP='DESIGN/MARKET PLACE/VIDEOS/';
add('reel-antes-depois','Obra real','reel','Do telhado aparente ao forro pronto',[
 {layout:'foto',titulo:'Esse teto ficou irreconhecível',foto:'obra-antes'}],
 'Antes: telhado aparente e tubulação à vista. Depois: forro vinílico liso na cor Freijó.\n\nSem massa e sem pintura. Dificulta a proliferação de mofo e, para limpar, basta um pano úmido.\n\nComente EU QUERO e chamamos você no direct.',T.obra,{cenas:[
  ['0-2s','Telhado aparente, câmera parada','Olha como era esse teto.','Antes',VI+'IMG_0895.MP4'],
  ['2-6s','Estrutura sendo fixada, acelerado 4x','Primeiro entra a estrutura metálica.','Estrutura',VI+'IMG_0905.MP4'],
  ['6-12s','Réguas encaixando, acelerado 4x','Depois é só encaixar uma régua na outra.','Encaixe macho e fêmea',VM+'Mono - Freijó - Instalação.mp4'],
  ['12-14s','Corte seco para o teto pronto','E fica assim.','Depois',VM+'VID_20260915_115400_00_149(1).mp4'],
  ['14-20s','Passeio pela sala pronta','Sem massa e sem pintura. Cor Freijó.','Natureshell liso Freijó',VM+'VID_20260915_114700_00_145.mp4'],
  ['20-23s','Fecha no encontro com a janela','Comenta EU QUERO que a gente te chama.','Comente EU QUERO',VM+'VID_20260915_115400_00_149.mp4']],nota:'Confirme a autorização do cliente para publicar imagens da residência.'});
add('reel-timelapse','Obra real','reel','A montagem em 15 segundos',[
 {layout:'foto',titulo:'A montagem em 15 segundos',foto:'obra-estrutura'}],
 'Estrutura, arremate e régua a régua.\n\nAceleramos a montagem de um forro vinílico para mostrar o processo. O encaixe macho e fêmea dá ritmo ao trabalho e mantém o acabamento alinhado.\n\nEnvie para quem está planejando a reforma.',T.obra,{cenas:[
  ['0-2s','Equipe na obra, teto aberto','A montagem de um forro em 15 segundos.','Começo',VI+'IMG_0878.MP4'],
  ['2-9s','Câmera fixa: 13 min acelerados cerca de 115x','(só trilha)','Estrutura',VI+'IMG_0890.MP4'],
  ['9-13s','Réguas na cozinha, acelerado 8x','(só trilha)','Réguas',VI+'IMG_0909.MP4'],
  ['13-15s','Sala pronta','Pronto.','Forro liso Freijó',VM+'VID_20260915_115400_00_149(1).mp4']],nota:'Os instaladores aparecem nas imagens: confirme a autorização deles e do cliente.'});
add('reel-perguntas','Técnico','reel','3 perguntas que todo cliente faz',[
 {layout:'pergunta',tema:'bronze',titulo:'3 perguntas que todo cliente faz',texto:'sobre forro vinílico'}],
 'Dá mofo? Como limpa? Pode na varanda?\n\nO PVC dificulta a proliferação de mofo, a limpeza é com pano úmido e a varanda pode, desde que seja coberta e sem sol direto.\n\nQual é a sua pergunta? Comente, que a resposta pode virar o próximo vídeo.',T.forro,{cenas:[
  ['0-3s','Falando para a câmera, forro ao fundo','Três perguntas que todo mundo faz sobre forro vinílico.','3 perguntas','Gravar, no formato do reel de 19/11'],
  ['3-9s','Forro pronto','Dá mofo? O PVC resiste à umidade e dificulta o mofo. Só não corrige infiltração.','1. Dá mofo?',VP+'liso.mp4'],
  ['9-15s','Mão passando pano na régua','Como limpa? Pano úmido. Só isso.','2. Como limpa?','Gravar detalhe'],
  ['15-22s','Área coberta com vista externa','Pode na varanda? Pode, se for coberta e sem sol direto.','3. Pode na varanda?',VM+'VID_20260915_115400_00_149.mp4'],
  ['22-26s','Volta para a câmera','Tem outra dúvida? Comenta aqui que eu respondo.','Comente sua dúvida','Gravar']]});
add('reel-restaurante','Obra real','reel','Olhe para cima',[
 {layout:'foto',titulo:'Você repara no teto do restaurante?',foto:'obra-restaurante-3'}],
 'Pouca gente repara. Todo mundo sente.\n\nForro vinílico liso na cor Castanheira, em restaurante em funcionamento. Plano contínuo, luz embutida e um salão mais acolhedor.\n\nMarque alguém que tem um restaurante.',T.obra.replace('#antesedepois ','')+' #arquiteturacomercial',{cenas:[
  ['0-2s','Forro em primeiro plano','Você repara no teto do restaurante?','Olhe para cima',VO+'Churrascaria Venturin - Liso - Castanheira/WhatsApp Video 2026-09-13 at 12.53.14 PM.mp4'],
  ['2-7s','Passeio pelo forro e perfil de luz','Pouca gente repara. Mas muda tudo.','Natureshell liso Castanheira','Continuação do mesmo vídeo'],
  ['7-10s','Foto do detalhe dos spots','Forro vinílico, cor Castanheira.','www.monobr.com',VO+'Churrascaria Venturin - Liso - Castanheira/ (fotos)']],
  nota:'Há clientes ao fundo: prefira os trechos voltados para o teto e confirme a autorização do restaurante.'});
add('reel-ripado-luz','Cores','reel','A luz desenha o ripado',[
 {layout:'foto',titulo:'Repare na sombra',foto:'obra-ripado-2'}],
 'O ripado nunca é igual por muito tempo.\n\nConforme a luz muda, a sombra entre as ripas muda junto. É isso que dá profundidade a uma superfície que poderia ser só um teto.\n\nRipado Natureshell, direto da obra.\n\nSalve como referência.',T.ripado,{cenas:[
  ['0-3s','Detalhe bem próximo das ripas','(som ambiente)','Repare na sombra',VP+'ripado.mp4'],
  ['3-8s','Movimento lento do canto à janela','A luz muda. A superfície acompanha.','Ripado Freijó',VO+'Rafael Figueiredo - Ripado Freijó/WhatsApp Video 2026-09-17 at 2.15.56 PM.mp4'],
  ['8-11s','Fachada da casa','Ripado Natureshell, no teto.','Natureshell',VO+'Rafael Figueiredo - Ripado Freijó/WhatsApp Video 2026-09-17 at 2.15.57 PM (1).mp4']]});

/* ───────── STORIES ───────── */
add('story-enquete','Especificação','story','Enquete: ripado ou liso?',[
 {layout:'duo',tema:'bege',foto:'par-jantar-ripado',foto2:'par-jantar-liso',rotulo1:'Ripado',rotulo2:'Liso',glifos:true}],'Figurinha de enquete: Ripado / Liso','');
add('story-cores','Cores','story','Enquete: qual cor?',[
 {layout:'paleta',tema:'creme',titulo:'Qual cor entra no seu projeto?'}],'Figurinha de quiz ou caixa de perguntas','');
add('story-duvidas','Técnico','story','Caixa de perguntas técnica',[
 {layout:'pergunta',tema:'bronze',titulo:'Tire sua dúvida de obra',texto:'Nosso suporte técnico responde aqui.'}],'Figurinha de caixa de perguntas','');
add('story-catalogo','Marca','story','Catálogo na bio',[
 {layout:'objeto',tema:'creme',titulo:'Catálogo 2026',texto:'Medidas, cores e instalação em um só lugar.',objeto:'pilha-liso'}],'Figurinha de link para o catálogo','');

/* ───────── LITH ───────── {LITH} recebe os acabamentos atuais da linha, inclusive os cadastrados depois */
const NL='Dados técnicos do Catálogo v1.2 e selos das artes de marketplace. "Resistente a fogo" e "resistente ao tempo" precisam do ok do responsável técnico.';
const CTAL={layout:'cta',tema:'pessego',titulo:'Solicite seu orçamento',texto:'www.monobr.com',tipo:'lith'};
/* modelo usado para cada acabamento da Lith e para as cores novas */
window.MONO_MODELO_COR=(c,d)=>{
  const n=c.nome,lith=c.linha==='Lith',fs=d.fotos||[];
  return{id:'foco-'+n.normalize('NFD').replace(/[^a-z0-9]/gi,'').toLowerCase(),pilar:lith?'Lith':'Cores',tipo:'carrossel',titulo:(lith?'Lith em foco: ':'Cor em foco: ')+n,cor:n,
   slides:[lith?{layout:'dobra',tema:d.tema||'bronze',cor:n}:{layout:'faixas',tema:'creme',titulo:n,cor:n,texto:'',seta:true},
    ...fs.slice(0,1).map(f=>({layout:'moldura',tema:'creme',foto:f,tipo:lith?'lith':''})),
    {layout:'texto',tema:'bege',titulo:d.frase||n,texto:d.desc||'Descreva aqui a textura e o efeito no ambiente.',tipo:lith?'lith':'',seta:true},
    ...fs.slice(1,3).map(f=>({layout:'moldura',tema:'creme',foto:f,tipo:lith?'lith':''})),
    {layout:'pedra',tema:d.tema2||'creme',cor:n},
    ...(lith?[{layout:'tabela',tema:'bronze',titulo:'Lith '+n,texto:'Placa: 1200 x 600 mm\nEspessura: 3,5 (±1) mm\nAplicação: Interna e externa\nSuperfície: Plana ou curva',tipo:'lith'}]:[]),lith?CTAL:CTA],
   legenda:(d.leg||`${n} chega à linha ${c.linha}.\n\nDescreva a textura, a luz e onde ela funciona melhor.`)+(lith?'\n\nPeça sua amostra no direct.':'\n\n'+CAT),tags:lith?T.lith:T.cor,nota:lith?NL:''};
};
[
 ['Travertino',{tema:'bronze',tema2:'bege',fotos:['lith-travertino-fachada','lith-travertino-cozinha','lith-travertino-quarto'],frase:'O desenho da pedra, sem o peso.',desc:'Veios contínuos em cinza claro. Na horizontal, alongam a parede. Na vertical, levantam o olhar.',
  leg:'O Travertino é feito de camadas. O desenho conta isso.\n\nNa Lith, os veios contínuos da pedra aparecem em uma lâmina flexível de 3,5 mm, para paredes internas e fachadas. Na horizontal, alongam o plano. Na vertical, levantam o olhar.\n\nO desenho da pedra, sem o peso.'}],
 ['Ondulado',{tema:'creme',tema2:'bronze',fotos:['lith-ondulado-fachada','lith-ondulado-lavabo'],frase:'A luz faz metade do desenho.',desc:'Relevo em ondas verticais. A sombra muda ao longo do dia e a superfície muda junto.',
  leg:'No Ondulado, a luz faz metade do desenho.\n\nO relevo em ondas verticais cria sombra própria e muda ao longo do dia. Funciona como ponto focal em lavabos e dá ritmo a fachadas inteiras.\n\nNo catálogo técnico, você encontra como Ripple Board.'}],
 ['Concreto',{tema:'bege',tema2:'creme',fotos:['lith-concreto-fachada','lith-concreto-cozinha','lith-concreto-lavabo'],frase:'A marca da fôrma, sem a fôrma.',desc:'Textura de concreto ripado, com juntas verticais. Base neutra para madeira e cor.',
  leg:'Concreto aparente pede fôrma, cura e paciência. Esta superfície pede uma lâmina de 3,5 mm.\n\nO acabamento Concreto da Lith traz a textura e as juntas verticais da fôrma de madeira. Neutro, deixa a marcenaria e a cor aparecerem.\n\nNo catálogo técnico, você encontra como Concrete Board.'}]
].forEach(([n,d])=>{const m=window.MONO_MODELO_COR({nome:n,linha:'Lith'},d);I.push(m)});
add('lith-volta','Lith','carrossel','Lith: a pedra que dobra',[
 {layout:'dobra',tema:'bronze',cor:'Travertino',titulo:'Pedra que dobra'},
 {layout:'texto',tema:'bege',titulo:'3,5 mm de espessura',texto:'Placas de 1200 x 600 mm, leves e maleáveis, que acompanham paredes curvas e superfícies cilíndricas.',tipo:'lith',seta:true},
 {layout:'textura',cor:'Travertino',foto:'lith-maos',py:.1},
 {layout:'pedra',tema:'bege',cor:'Travertino'},{layout:'pedra',tema:'bronze',cor:'Ondulado'},{layout:'pedra',tema:'creme',cor:'Concreto'},
 {layout:'numero',tema:'creme',titulo:'Emissões',numero:'-95%',texto:'**95,4% menos CO₂e que a cerâmica.** São 1,02 kg de CO₂e por m².',tipo:'lith'},CTAL],
 'Parece pedra. Dobra como tecido.\n\nA Lith é um revestimento flexível de 3,5 mm que acompanha curvas e colunas e pode ser aplicado diretamente sobre bases antigas. Em emissões, são 1,02 kg de CO₂e por m², 95,4% menos que a cerâmica.\n\nDe volta ao catálogo MONO, nos acabamentos {LITH}.\n\nQual deles entra no seu projeto?',T.lith,{nota:NL});
add('lith-dentro-fora','Lith','carrossel','Dentro e fora, a mesma superfície',[
 {layout:'pergunta',tema:'bronze',titulo:'A fachada pode entrar em casa?',tipo:'lith',seta:true},
 {layout:'duo',tema:'creme',foto:'lith-travertino-fachada',foto2:'lith-travertino-cozinha',rotulo1:'Fora',rotulo2:'Dentro',tipo:'lith'},
 {layout:'duo',tema:'bege',foto:'lith-ondulado-fachada',foto2:'lith-ondulado-lavabo',rotulo1:'Fora',rotulo2:'Dentro',tipo:'lith'},
 {layout:'duo',tema:'creme',foto:'lith-concreto-fachada',foto2:'lith-concreto-cozinha',rotulo1:'Fora',rotulo2:'Dentro',tipo:'lith'},CTAL],
 'O mesmo acabamento na fachada e na cozinha. A casa ganha continuidade.\n\nA Lith pode ser usada em paredes internas e externas. Isso permite levar a textura da entrada para dentro do projeto, sem trocar de material no caminho.\n\nImagens ilustrativas, nos acabamentos Travertino, Ondulado e Concreto.\n\nSalve como referência.',T.lith,{nota:NL});
add('lith-lancamento','Lith','post','Lançamento: pedra flexível',[
 {layout:'lancamento',tema:'bege',titulo:'Lançamento',texto:'Pedra flexível',objeto:'pilha-lith',tipo:'lith'}],
 'A pedra ficou flexível.\n\nA Lith chega nos acabamentos {LITH}, em lâminas de 3,5 mm que acompanham paredes planas e curvas.\n\nPeça sua amostra no direct.',T.lith,{nota:NL});
add('lith-acabamentos','Lith','post','Os acabamentos da Lith',[
 {layout:'paleta',tema:'creme',titulo:'Pedra flexível, em novos acabamentos.',tipo:'lith'}],
 '{LITH}.\n\nCada acabamento da Lith responde à luz de um jeito: um pelo veio, outro pelo relevo, outro pela marca da fôrma. Todos na mesma lâmina flexível de 3,5 mm.\n\nQual textura você quer ver de perto?',T.lith,{nota:NL});
add('lith-coluna','Lith','post','Curva também se reveste',[
 {layout:'numero',tema:'creme',titulo:'Apenas',numero:'3,5',texto:'**milímetros.** Espessura que acompanha paredes curvas e colunas.',tipo:'lith'}],
 'Parede curva costuma limitar o revestimento. Aqui, ela é o ponto de partida.\n\nCom 3,5 mm de espessura, a Lith acompanha colunas e superfícies cilíndricas e pode ser instalada diretamente sobre bases antigas.\n\nDisponível em {LITH}.\n\nPeça mais informações no direct.',T.lith,{nota:NL});
add('lith-enquete','Lith','story','Enquete: qual textura?',[
 {layout:'paleta',tema:'bronze',titulo:'Qual textura você quer ver de perto?',tipo:'lith'}],'Figurinha de enquete com os acabamentos da Lith','');

/* fotos do restaurante: aproxima no teto para não mostrar os clientes */
I.forEach(i=>i.slides.forEach(s=>{if(/^obra-restaurante/.test(s.foto||'')){s.zoom=1.4;s.py=0}}));
window.MONO_IDEIAS=I;

/* Posts próprios visíveis no perfil público em 17/12/2026 (curtidas e comentários exibidos na página) */
window.MONO_PUBLICADOS=[
 ['2026-11-19','Df70N7eiWFF','reel','Forro vinílico: EU QUERO',null,null,'Conheça nossos forro vinílico. Não mofa, a manutenção é baixa e para limpar é só usar um pano úmido. Comenta EU QUERO que a gente te chama no direct.','"Não mofa" promete mais que o catálogo, que fala em dificultar a proliferação. Há também um erro de concordância em "nossos forro".'],
 ['2026-06-10','DZaxQp2FSUC','reel','Revestimento e identidade do projeto',25,8,'O revestimento certo não é apenas um acabamento, ele faz parte da identidade do projeto.'],
 ['2026-05-29','DY8Lfi9kZSc','post','Painel na cor Cedro',1,1,'A força do espaço não está no excesso, mas na precisão com que cada material é escolhido e aplicado.'],
 ['2026-05-27','DY2tW3GCd4h','post','Vinílico na prática',2,1,'No vinílico, o desempenho não está só no material, está na aplicação. Durabilidade é construção, não promessa.','Cita "preparo correto do contrapiso", mas a linha é de parede e teto.'],
 ['2026-05-25','DYxBp_Hkbyd','post','Amostras em escala real',3,1,'A escolha dos materiais é onde o projeto começa a ganhar forma.'],
 ['2026-05-22','DYpS3unFPzX','post','Catálogo completo',0,0,'O primeiro contato com um material define o rumo de todo o projeto.'],
 ['2026-05-20','DYkrd_ggXE4','post','Forro Castanheira',1,2,'Castanheira é a escolha que sustenta o projeto com presença e discrição.'],
 ['2026-05-18','DYfAFHYoAXo','post','Ripado ou Lambri?',0,0,'O ripado traz movimento e protagonismo, enquanto o lambri cria continuidade e equilíbrio visual.','Hashtags em inglês, com erro em #archteture.'],
 ['2026-05-15','DYYIbpNAX02','post','Painel liso Nogueira',2,0,'Menos fragmentação, mais unidade.'],
 ['2026-05-13','DYSIG_uEc6r','post','Amostras na mesa',3,0,'Clareza na escolha, precisão no resultado.'],
 ['2026-05-11','DYM-p9niRRE','post','Nogueira, três ambientes',5,0,'Nogueira. Três ambientes. Uma decisão que faz sentido em qualquer projeto.']
].map(a=>({data:a[0],cod:a[1],tipo:a[2],titulo:a[3],curtidas:a[4],coment:a[5],trecho:a[6],obs:a[7]||''}));

window.MONO_FATOS=[
 ['Ripado Natureshell','160 x 22 x 2900 mm'],['Liso Natureshell','200 x 8 x 5800 mm'],['Cores Natureshell','Carvalho, Cedro, Freijó, Castanheira e Nogueira, nos dois perfis'],
 ['Encaixe','Macho e fêmea'],['Acabamento','Verniz fosco'],['Acessórios','Arremate e emenda'],['Limpeza','Pano úmido com solução de água e álcool a 50%'],
 ['Reação ao fogo','Classe IIA - d0'],['Aplicação','Paredes e tetos, internos ou externos protegidos'],['Exposição solar','Não indicado'],['Temperatura máxima','45 °C'],
 ['Estrutura','Perfis a cada 40 cm, o primeiro a 20 cm da parede'],['Desvão menor que 50 cm','Perfis metálicos e manta térmica sobre o forro'],
 ['Variação','Desenhos diferentes entre placas e tonalidade entre lotes'],['Placa Lith','1200 x 600 x 3,5 (±1) mm, para áreas internas e externas, planas ou curvas'],['Emissões da Lith','1,02 kg de CO₂e por m², 95,4% menos que a cerâmica']];
})();
