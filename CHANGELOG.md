<!-- **************************************************************************
     * Nabla — Guia do aluno POLI/UPE                            CHANGELOG.md *
     *------------------------------------------------------------------------*
     * Copyright © 2026  Arthur Epifanio De Azevedo                           *
     * Todos os direitos reservados.                                          *
     *                                                                        *
     * Software proprietário — ver arquivo LICENSE.                           *
     *                                                                        *
     * Autor:   Arthur Epifanio De Azevedo                                    *
     * Página:  https://github.com/ArthurrAzeved0                             *
     * Contato: arthur_azevedo05@hotmail.com                                  *
     ************************************************************************** -->
# Changelog

Todas as mudanças relevantes deste projeto. O formato segue
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o versionamento é
[semântico](https://semver.org/lang/pt-BR/).

A série **1.x** é o site original, "Responde Aí" — HTML/CSS/JS sem build. A série
**2.x** é o **Nabla**: reescrita sobre Astro + TypeScript, com nome e identidade
novos. As `2.0.0-alpha.*` são as fases da migração, uma tag por fase; a `2.0.0`
é a virada, quando o Nabla passou a ser o site no ar.

## [2.18.0] — 2026-12-14

### Adicionado

- **Toda questão tem um assunto padronizado, e o banco filtra por assunto e
  por período.** Cada cadeira ganhou um vocabulário fechado
  (`src/content/assuntos/<cadeira>.json`): 189 assuntos nas oito cadeiras,
  cada um ligado à seção da teoria que o ensina. A etiqueta da questão sai
  desse vocabulário e diz um tópico só — "Teorema de Green", e não mais
  "Green · integral no triângulo" —; o detalhe do problema virou um resumo,
  que aparece como dica. O painel de cada prova filtra por assunto e por
  período, que sai da origem (uma questão que caiu em 2022.1 e 2023.2 aparece
  nos dois), com "Sem data" para o que não tem semestre. O filtro vai para o
  endereço, então se compartilha, e o modo simulado sorteia dentro dele. As
  questões também carregam metadados para filtros futuros (amortecimento,
  sistema de coordenadas, tipo de colisão…), guardados no arquivo e fora do
  painel por enquanto.
- **Botão Praticar no pé de cada seção da teoria.** Abre
  `/cadeiras/<cadeira>/praticar/<seção>/`: todas as questões daquele assunto,
  do 1º EE, do 2º EE e da final, separadas por avaliação e com os mesmos
  filtros. Antes, a teoria não levava a questão nenhuma.
- **O Nabla em texto puro, para usar como fonte.** `/llms.txt` (o índice, no
  padrão llmstxt.org), `/llms/<cadeira>.txt` com a teoria e as questões de uma
  cadeira — o tamanho certo para o NotebookLM — e `/llms-full.txt` com tudo.
  O desenho sai, ficam o texto, as fórmulas em LaTeX, as legendas, o gabarito
  e os passos.
- **36 tópicos de teoria que as provas cobravam e o conteúdo não ensinava**,
  cada um com "A ideia.", símbolos e exemplo conferido: o tubo de Pitot, a
  equação geral da difusão de calor, a velocidade média de uma mistura, a
  massa específica de gás ideal (Fenômenos); a fonte controlada em transitório
  e o amp. op. fora do inversor e do não inversor (Circuitos); resistência por
  integração, força entre as placas, campo no eixo da espira, efeito Hall pela
  velocidade de deriva (Eletromagnetismo); momento angular do corpo rígido,
  curva compensada, velocidade terminal, engrenagens cônicas (Dinâmica);
  ponto singular irregular, raízes complexas repetidas, queda com resistência
  do meio (Equações Diferenciais); potencial complexo de escoamento e Fourier
  pela série de Maclaurin (Complementos); o feixe molecular oblíquo e a
  evaporação (Ondulatória); plano tangente a superfície parametrizada e
  imagem de função (Cálculo 3).
- **A final de 2026.1 de Cálculo 3** (q13 a q16 da final) e **o 2º EE de
  2026.2 de Fenômenos**: duas questões novas (o tubo gotejador e o nível do
  tanque que zera a força no suporte), e as outras três, que repetem o 2º EE
  de 2026.1, ganharam as duas origens.
- **As finais de Equações Diferenciais de 2023.2, 2024.2 e 2025.2** (q13 a q24
  da final), com a seção 06 de teoria — substituições homogêneas e
  $y' = f(ax + by + c)$.
- **Os 1º e 2º EE de 2026.2 de Complementos** e **o 2º EE de 2026.2 de
  Dinâmica** (q36 a q38), e **oito questões de final de Dinâmica** (q07 a q14,
  de 2024.1, 2024.2 e 2025.2), com as engrenagens cônicas em perspectiva.

### Alterado

- **Questão repetida na mesma avaliação vira uma só**, com todos os semestres
  na origem; repetida em avaliações diferentes continua nas duas abas, porque
  mostra o que cai em cada prova. Foram fundidas quatro (duas de Circuitos,
  uma de Complementos, uma de Fenômenos), e em Complementos os itens de uma
  mesma questão de prova, que estavam em arquivos separados, voltaram a ser
  uma questão. A 2ee/q14 de Ondulatória, que também caiu na final de 2024.1,
  passou a aparecer na aba da final.
- **O número exibido é a posição na avaliação**, não o do arquivo: a fusão não
  deixa buraco na numeração, e o progresso salvo de quem estuda não muda.
- **`pontos` virou número** e o rótulo ("2,5 pts", "1 pt") é formatado na
  exibição — acabou o "1,50 pt" ao lado de "1,5 pts".
- **O gabarito mostra só a resposta certa.** Saíram os avisos de "o gabarito
  oficial erra aqui" de 32 questões; onde o aviso ensinava algo, virou uma dica
  neutra ("Não esqueça o caso em que y é zero", "Turbina multiplica, bomba
  divide").
- A folga do cartão social passou a ser de 3 unidades fixas, não 5 %.

- **O 2º EE de 2026.1 de Fenômenos, do Prof. Marcos Barbosa.** Sete questões
  novas, q72 a q78 do 2º EE: as hipóteses de Bernoulli, o termo convectivo de
  Navier-Stokes, a vazão num tubo inclinado em unidades técnicas
  ($28{,}0\ \mathrm{L/s}$), os grupos adimensionais de um corpo parcialmente
  submerso ($Re$ e $Fr$), a força num cotovelo vertical preso por luvas
  ($560$ e $600\ \mathrm{N}$), a perda de carga num trecho com cinco curvas
  ($1{,}20\ \mathrm{m}$) e o forno de duas camadas ($1480\ \mathrm{kcal/h}$ por
  $\mathrm{m^2}$). Nenhuma delas repete a 2ª lista de 2026.2.
- **Os 1º EE de 2026.1 e 2026.2 de Fenômenos, do Prof. Marcos Barbosa.** Nove
  questões novas no 1º EE, q52 a q60: os conceitos de propriedades e de
  classificação dos escoamentos, as duas versões do óleo entre placas
  ($36$ e $48\ \mathrm{N/m^2}$), a massa aparente do bloco de concreto, o canto
  arredondado de um tanque com o centro do arco na superfície, a comporta que
  gira contra um gás pressurizado ($z_{min} \approx 6{,}27\ \mathrm{m}$) e o
  bloco de gelo no mar. As outras quatro questões das duas provas são da 1ª
  lista de 2026.2 e viraram notas "Caiu de novo" nas q43, q44, q47 e q49, com
  a conta refeita onde os dados mudaram.
- **O Teste de 2026.2 de Complementos, o simulado do 2º EE.** Cinco dos seis
  quesitos repetem, palavra por palavra, o 2º EE de 2026.1; o único novo virou
  a q35 do 2º EE: a barra isolada com o degrau como temperatura inicial, cuja
  resposta é $u(x,t) = 1$ — o trecho do degrau em $[-\pi,0)$ fica fora da
  barra. As q18, q19, q20, q21 e q23 ganharam a nota "Caiu de novo", com o
  número do quesito no teste.
- **O diagrama de Moody-Rouse aparece nas questões que o usam.** Quatro
  questões de Fenômenos liam o $f$ "no diagrama" sem mostrá-lo; agora o
  diagrama está no passo, com a curva de rugosidade relativa, o $Re$ da questão
  e o $f$ lido em destaque: a q27 do 1º EE ($d/\varepsilon = 2000$,
  $f \approx 0{,}017$), as q44 ($1000$, $0{,}02$) e q67 ($40$, $0{,}053$) do
  2º EE, e a q68 do 2º EE, que faz a leitura ao contrário — de $Re$ e $f$ para
  a curva $D_H/K \approx 2000$. As curvas são geradas no build pela equação de
  Colebrook-White, com a laminar até $Re = 2000$, a transição até $2400$ e a
  fronteira da turbulência plena. Os rótulos da leitura têm uma auréola da cor
  do fundo, para não serem riscados pelas curvas que cruzam.

### Corrigido

- **O "Ver material" de mais de 40 questões caía na seção errada** — o mapa
  antigo de tema para seção ligava, por exemplo, as questões de supernó de
  Circuitos à seção de Kirchhoff, e a perda localizada de Fenômenos à de perda
  distribuída. A revisão questão por questão, lendo enunciado e resolução,
  corrigiu todas.
- **Enunciados conferidos contra a prova original**: a q04 do 1º EE de
  Eletromagnetismo tinha valores e topologia errados (refeita, com a figura);
  a q02 do mesmo EE passou a pedir o campo na superfície da esfera, como a
  prova ($2{,}41\times10^5$ N/C); a q09 do 2º EE de Cálculo 3 é
  $e^{\cos x}$; e cinco de Equações Diferenciais, três de Dinâmica e duas de
  Ondulatória ficaram coerentes com o que a prova pede.
- **Duas respostas que eram a do gabarito do professor e estavam erradas**,
  em Fenômenos: a parede composta da q18 do 2º EE soma os paralelos pesando a
  fração de área de cada material ($258\ \mathrm{W/m^2}$, eram 418,8), e a
  turbina da q02 da final multiplica pelo rendimento ($12{,}3$ kW, eram 19,3).
  A q17 do 2º EE usava $\sigma = 5{,}77\times10^{-8}$; com o valor certo,
  $5{,}67\times10^{-8}$, a emissividade vai a $0{,}451$.
- **A q67 do 2º EE de Fenômenos (2ª lista) passa a contar as duas subidas da
  tubulação.** O comprimento da perda distribuída era só a soma dos trechos
  horizontais dados ($L_{1,2} + L_{2,5} + L_{5,7} = 3$ m); faltavam os dois
  trechos verticais de $0{,}5$ m, de (2) a (3) e de (4) a (5), onde o fluido
  também atrita na parede. Com $L = 4$ m (e $2$ m até o ponto A), a resposta
  vai a $v = 1{,}45$ m/s, $Q = 4{,}1$ L/s e $p_A = 14{,}5$ kPa (eram 1,48 m/s,
  4,2 L/s e 14,7 kPa). Saiu a caixa que tratava as subidas como leitura
  alternativa.

## [2.17.0] — 2026-11-18

### Adicionado

- **Fundamentos da Ondulatória e Termodinâmica, a oitava cadeira: 43 seções de
  teoria.** É a Física 3 (FISC0013) do Halliday, vol. 2. O programa foi tirado
  das provas, e não da ementa do acervo, que é a antiga (com óptica e ondas
  eletromagnéticas): o **1º EE** cobre os capítulos **12 a 16** — equilíbrio e
  elasticidade, gravitação, fluidos, oscilações e ondas numa corda — e o
  **2º EE**, os capítulos **18 a 20** — temperatura e calor com a primeira lei,
  teoria cinética dos gases, e entropia com a segunda lei. O capítulo 17 (ondas
  sonoras) fica de fora: não é cobrado, e nenhuma das provas do acervo o usa.
  Cada seção segue o padrão do site ("A ideia.", o que é cada símbolo, macetes
  e um exemplo resolvido), e os macetes apontam para o que as provas de 2023 a
  2026 de fato cobram: a órbita geoestacionária, o tanque com o jorro que
  afina, o sifão com $p \geq 0$, a fase do MHS pelo quadrante, a onda lida da
  equação, a mistura com gelo, $W = \int p\,dV$ com $p = aV^2$, o diatômico que
  "gira mas não oscila" e a comparação de um ciclo com o de Carnot. **27
  figuras** acompanham o texto, do diagrama de corpo livre da escada ao ciclo
  de Carnot no plano $p$–$V$ com as curvas calculadas.
- **O nó da cadeira acende em cinco grades**, as do perfil vigente de
  Automação, Eletrônica, Mecânica, Telecomunicações e Civil. O site vai de 153
  para **196 seções** de teoria.
- **64 questões de prova da cadeira**, com gabarito e passo a passo: 35 do
  1º EE, 22 do 2º EE e 7 da final, das provas de 2023.1 a 2026.1, da 2ª
  chamada de 2023.1 e das duas provas colegiadas. A questão que caiu igual em
  dois semestres vira um cartão só, com as duas origens. Onde a foto da 2ª
  chamada corta o texto, o trecho veio do problema correspondente do Halliday,
  e o passo a passo diz qual. **22 questões têm figura**, redesenhada em SVG e
  conferida ao lado da original. Nenhuma das provas cobra o capítulo 17. O site
  vai de 558 para **622 questões**.
- **A 2ª lista de exercícios de Fenômenos de Transporte (2026.2), resolvida
  inteira.** É a lista do **Prof. Marcos Barbosa da Silva Junior** sobre
  dinâmica dos fluidos, que vale de $0{,}0$ a $2{,}0$ pontos na nota do 2º EE:
  Bernoulli e Torricelli, o Venturi vertical, bomba ou turbina, forças em
  redução e em turbina pela quantidade de movimento, semelhança e teoria dos
  modelos, perdas distribuídas e localizadas, comprimento equivalente,
  instalação ramificada e o tubo de Pitot. As **16 questões** entraram no banco
  do 2º EE (q56 a q71), com `origem: "2ª lista · 2026.2"`, e **13 figuras novas
  em SVG** conferidas ao lado do original. Duas leituras ficam declaradas na
  própria questão: na q67, o comprimento é a soma dos $L_{i,j}$ dados (com as
  subidas, a resposta muda 2%), e na q69, que nomeia as peças sem dar a
  tabela, os comprimentos equivalentes são os da tabela de Azevedo Netto. A
  cadeira vai de 113 para **129 questões**, e o site, de 622 para **638**.
- **As três provas de 2026.1 de Equações Diferenciais (C4).** O **1º EE**
  entrou como q21 a q25 (coeficientes indeterminados com o lado direito que já
  é solução, equação exata com a prova por derivação implícita, Cauchy-Euler
  com raiz dupla, a lei de crescimento a partir de dois tamanhos e a 2ª ordem
  sem $y$ por $y' = p$); o **2º EE**, como q17 a q19 (pontos singulares e
  equação indicial, sistema com autovalor duplo $\lambda = 0$ e Frobenius em
  $y'' = xy$); e a **final**, como q09 a q12 (fator integrante com seno,
  Cauchy-Euler, variação de parâmetros e o circuito RLC paralelo como sistema,
  com o circuito desenhado pelo gerador do site). São **12 questões**, e o
  site vai para **650**.
- **Mais cinco provas antigas de Equações Diferenciais (C4).** O **1º EE de
  2022.2** trouxe a queda com resistência do meio e a velocidade limite (q26)
  e duas Cauchy-Euler por redução de ordem e variação de parâmetros (q27); a
  questão de Bessel dessa prova é a mesma da q19, que passa a ter os dois
  períodos na origem. A **2ª chamada do 1º EE de 2024.1** trouxe as bactérias
  entre 1 h e 4 h, a fórmula de Abel e o $b$ que torna a equação exata (q28 a
  q30). No 2º EE entraram **2022.2** (sistema 3×3, Cauchy-Euler com raízes
  complexas e Bernoulli, q20 a q22), **2023.2** (a recorrência de Legendre, a
  verificação de um sistema 3×3 e duas não homogêneas, q23 a q25), **2024.1**
  (pontos singulares em $x = \pm 2$, sistema 3×3 com par complexo e os dois
  tanques de salmoura, com figura nova, q26 a q28) e a **2ª chamada de
  2024.1** (sistema com $5 \pm 2i$ e 3ª ordem com ressonância, q29 e q30). As
  questões que já estavam no site ficaram de fora. São **16 questões**, e o
  site vai para **666**.

### Alterado

- **A teoria e as questões do 2º EE de Fenômenos agora usam a notação do
  Prof. Marcos Barbosa**, tirada dos slides 7 a 12 dele. Na teoria: os limites
  de Reynolds passam a $2000$ e $2400$; Bernoulli ganha as cargas $H_G$, $H_C$
  e $H_P$, de onde vêm, e as seis hipóteses com as siglas dele (RP, SM, SP,
  PUS, FI, STC); a máquina usa $N = \gamma Q H$, $N_B$ e $N_T$ no eixo e
  $1\ \mathrm{CV} = 735\ \mathrm{W}$; a perda distribuída passa a $h_f$, com
  raio e diâmetro hidráulico, rugosidade $k$ e $D_H/k$, linha piezométrica e
  linha de energia e o diagrama de Moody-Rouse; a localizada passa a $h_s$ e
  $k_s$, com as tabelas de coeficientes e de comprimentos equivalentes dos
  slides; a quantidade de movimento é escrita como
  $\vec F_S = -[p_1A_1\vec n_1 + p_2A_2\vec n_2 + Q_m\Delta\vec v]$, com as
  normais para fora e as quatro aplicações; a análise dimensional vai para a
  base $FLT$; a semelhança, para as escalas $K$ e $Fr = v^2/(Lg)$; e
  Navier-Stokes ganha as componentes, a passagem de Euler a Bernoulli e os três
  exemplos dele (placas fixas, placa móvel e filme em plano inclinado). Onde os
  slides pulavam um passo, a teoria completa. As 16 questões da 2ª lista foram
  reescritas na mesma notação.

### Corrigido

- **44 figuras de Fenômenos redesenhadas depois de uma auditoria visual no
  tema escuro**, questão por questão, no 2º EE (27), na final (3) e no 1º EE
  (14). Os defeitos eram de quatro tipos: **tubulações desenhadas como uma linha
  só**, que agora são tubos de parede dupla, com as junções fundidas e
  entrando nos reservatórios por uma abertura; o **ícone de fluido em
  parênteses "(( ))"**, que parecia quebrado e virou linhas onduladas com seta;
  **rótulos encavalados** em setas, paredes e cotas; e desenhos errados — o
  perfil de velocidades da camada limite (q54 do 2º EE), a reação do apoio na
  curva (q55 do 2º EE, que apontava para baixo), a seta de $r_2$ maior que o
  raio (q06 da final), o Tanque 2 de boca para baixo (q20 do 1º EE) e os vetores
  velocidade soltos das linhas de corrente (q35 do 1º EE). Junto, as três
  questões que davam o limite de Reynolds como $4000$ passaram ao $2400$ do
  professor.
- **A velocidade média entre placas paralelas é $\tfrac{2}{3}\,v_{máx}$, não
  $\tfrac{1}{2}\,v_{máx}$.** A seção de Navier-Stokes dava a média do tubo
  circular (Hagen-Poiseuille) para o escoamento entre placas. Agora as duas
  aparecem, cada uma no seu caso.
- **Entrada de borda e entrada normal estavam trocadas na tabela de perdas
  localizadas**: a de borda, com quina viva, perde o dobro ($k_s = 1{,}0$ contra
  $0{,}5$). E "curva de 90°" e "joelho" eram tratados como a mesma peça; nos
  slides, o cotovelo de 90° vale $0{,}9$ e a curva, $0{,}4$.

### Notas de acervo

- **Os gabaritos oficiais erram em oito lugares**, e cada questão afetada
  explica o erro num parágrafo próprio:
  - o tubo em U de 2024.2 dá 1,47 cm, que é o desnível total; o pedido é
    $h = 0{,}490$ cm;
  - o sifão de 2025.2 dá 10,3 m, que é só $p_{atm}/\rho g$; descontada a
    altura do tubo, sobram 9,7 m;
  - o aquecimento isobárico de 2025.1 dá $Q = 249$ J, que repete o trabalho; o
    certo é 623 J, o único valor que fecha a primeira lei;
  - a máquina de Carnot de 2025.1 escreve $1 - 333/273$ no lugar de
    $1 - 333/373$ (o resultado está certo);
  - a prova de 2024.2 dá os calores específicos em "J/K·mol", que são
    J/(kg·K);
  - a mola da final de 2023.1 estica 9,0 cm, não os 7 cm da resolução;
  - o gabarito do massa–mola de 2024.2 troca as letras dos itens;
  - a final de 2024.1 escreve o calor latente em "kJ/g", que é kJ/kg.
- **O arquivo "2023.2 1EE Gabarito" do acervo é de outra cadeira**
  (Eletromagnetismo) e não foi usado.

## [2.16.0] — 2026-10-14

### Adicionado

- **A 1ª lista de exercícios de Fenômenos de Transporte (2026.2), resolvida
  inteira.** É a lista do **Prof. Marcos Barbosa da Silva Junior** sobre estática
  e cinemática dos fluidos, que vale de $0{,}0$ a $2{,}0$ pontos na nota do 1º EE.
  As **16 questões** entraram no banco do 1º EE (q36 a q51), com
  `origem: "1ª lista · 2026.2"`: a cadeira vai de 97 para **113 questões**, e o
  site, de 535 para **551**.
- **Onze figuras novas em SVG**, redesenhadas a partir do PDF com os tokens do
  tema: o plano inclinado da película lubrificante, as três estruturas do
  paradoxo hidrostático, os dois manômetros em U em série, o manômetro de cinco
  fluidos entre A e B, o de coluna diferencial com óleo, a parede a 45°, as três
  comportas (a articulada no topo, o quarto de círculo e a do limitador), o par
  peso/peso aparente e os dois reservatórios cúbicos. Conferidas uma a uma **ao
  lado do enunciado**, e não isoladas — o método que a auditoria de setembro
  firmou.
- **A convenção de constantes ficou explícita em cada questão.** Onde o
  enunciado dá $g$ ou massas específicas de tabela, vale $g = 9{,}81\ \mathrm{m/s^2}$;
  onde dá só densidade relativa, vale $\gamma_{\text{água}} = 10\,000\ \mathrm{N/m^3}$,
  como o resto da cadeira. As questões em que a escolha muda o número dizem
  quanto daria pela outra constante.
- **A 2ª chamada do 1º EE de 2025.1 de Complementos**, do Prof. César Leonardo, com as
  quatro questões: o logaritmo de $(1+i\tan z)/(1-i\tan z)$, que simplifica para o próprio
  $z$ porque é a definição do arco-tangente complexo; $u = \operatorname{sen}(x)\cosh(y)$ e
  sua conjugada, que reconstroem $\operatorname{sen} z$; e quatro integrais pela teoria de
  Cauchy, uma por ferramenta (polo simples, polo duplo, dois polos e polo de ordem 11). A
  questão de $(-i)^{1+i}$ **não virou questão nova**: é a mesma que já estava no banco vinda
  de 2026.1, e a procedência dela passou a citar as duas provas. O 1º EE da cadeira vai de 37
  para **40 questões**, e o site para **554**.
- **O 1º EE de 2026.2 de Equações Diferenciais**, dos Profs. César Leonardo, Valdson Jesus e
  Willames Soares, com as quatro questões e o gabarito oficial conferido: a linear com
  $\operatorname{cotg} x / x$, cujo fator integrante é o próprio $x$; a exata
  $(2xy^2-3)\,dx + (2x^2y+4)\,dy = 0$, com a prova por derivação implícita; a segunda solução
  de $x^2y'' + xy' + (x^2 - \tfrac14)y = 0$ por redução de ordem, a partir de
  $x^{-1/2}\operatorname{sen} x$; e a Cauchy-Euler $x^2y'' + xy' - y = x^3$ por variação de
  parâmetros. O cabeçalho da prova diz "2026.1", mas é molde antigo: a prova é deste semestre,
  e entrou com `origem: "2026.2"`. O 1º EE da cadeira vai de 16 para **20 questões**, e o site
  para **558**.

- **Uma seção nova na teoria de Fenômenos: "Tensão superficial e
  capilaridade".** A lista cobra o assunto e a teoria não o tinha. Entrou como
  **seção 05**, na ordem do conhecimento — depois das propriedades, da
  viscosidade e da classificação dos fluidos, e antes de a estática começar —,
  o que renumerou de 05 a 29 para 06 a 30, sem mexer em nenhum `id` nem em
  nenhum link. Cobre tensão superficial como força por comprimento, molhamento e
  ângulo de contato, a lei de Jurin (com as duas armadilhas: raio contra
  diâmetro, e o $h$ negativo do rebaixamento), a sobrepressão da gota, da bolha
  de sabão e do jato, e o efeito na leitura de manômetros de tubo fino. A
  cadeira vai de 29 para **30 seções**, e o site de 152 para **153**. Ela cabe em
  "Generalidades e Propriedades Físicas dos Fluidos", a primeira linha do
  programa de 2026.2.
- **A primeira figura da teoria de Fenômenos**, que até aqui era a única cadeira
  sem nenhuma: os dois capilares lado a lado, água com menisco côncavo subindo e
  mercúrio com menisco convexo descendo, com o $h$ trocando de sinal junto com o
  cosseno do ângulo de contato.

- **Passo a passo visual no 1º EE de Circuitos 1: 150 figuras de etapa nas
  43 questões.** A resolução era só texto, e circuito se entende vendo. Agora,
  depois dos passos que mudam o circuito, entra o desenho dele naquele estado:
  na redução, o circuito a cada associação, com o equivalente recém-formado em
  destaque e o caminho de volta com as correntes; na análise nodal, a
  referência, os potenciais e as correntes de cada LKC, com o supernó numa
  moldura; na superposição, um subcircuito por fonte (tensão desligada vira
  fio, corrente vira aberto, a controlada fica, com a variável renomeada); nas
  malhas, as correntes ↻ de cada janela; em Thévenin, os terminais em aberto, o
  curto, o circuito morto e o equivalente final; no amp. op., o $v_+$, o curto
  virtual e a saída. São desenhos do mesmo gerador das figuras do site, escritos
  no `.mdx` como lista de itens (`<Circuito itens={[...]}>`, editável como os
  circuitos do enunciado), usam as cores do tema (claro e escuro) e foram conferidos um a um contra o texto
  do passo. Ao redesenhar, todas as contas das 43 resoluções foram refeitas, e
  nenhuma resposta mudou.

- **Passo a passo visual também no 2º EE de Circuitos 1: 186 figuras nas 69
  questões.** É o mesmo tratamento do 1º EE, agora para transitórios: o
  circuito em $0^-$ (capacitor aberto, indutor em curto, chave na posição de
  antes) com as condições iniciais marcadas; em $0^+$, com o capacitor virando
  fonte de tensão e o indutor fonte de corrente; em $t\to\infty$; e o circuito
  morto, visto pelo armazenador, que dá $\tau$ ou o RLC série/paralelo com
  $\alpha$ e $\omega_0$. Todas como lista de itens do gerador, no `.mdx`. As 69
  resoluções foram refeitas na revisão.

### Alterado

- **O glifo ∇ do rodapé agora abre `/humans/`, uma página com o humans.txt.**
  O Web Analytics da Cloudflare só conta uma visita quando o beacon dele roda,
  e o beacon só é injetado em HTML: o `humans.txt`, texto puro, era visitado
  sem nunca aparecer nas métricas. A página lê o próprio `public/humans.txt` no
  build, então o texto é sempre o mesmo dos dois lados. O `/humans.txt`
  continua no ar, e o `<link rel="author">` segue apontando para ele, como
  manda a convenção.

### Corrigido

- **Três figuras do 2º EE de Circuitos 1 desenhavam um circuito diferente do
  da prova**, e a resolução só fechava com o original. Na **q05** (2023.2) a
  chave da esquerda tem a seta apontando para longe do contato — ela **abre**
  em $t=0$ e tira a fonte de $80\ \mathrm{V}$ —, mas estava como se fechasse;
  com as duas fechando, $v(0^+)$ daria $37{,}5\ \mathrm{V}$ e não os $10\ \mathrm{V}$
  do gabarito, e o Passo 3 escondia a contradição numa frase vaga. Na **q17**
  (2021.1) a chave é **comutadora** (o $3\ \Omega$ passa da fonte de $9\ \mathrm{A}$
  para a de $5\ \mathrm{V}$), e estava desenhada como chave simples com a fonte
  de $5\ \mathrm{V}$ sempre ligada — o que deixaria o circuito sem transitório.
  Na **q66** (2ª chamada de 2017.2) a fonte de $10\ \mathrm{V}$ do ramo de
  $200\ \Omega$ estava com a polaridade invertida, e as duas fontes se somariam
  em vez de se cancelar. As três foram conferidas na prova escaneada; os
  gabaritos não mudam. Em duas outras (**q31**, **q36**) uma seta de corrente do
  enunciado estava solta, ao lado do elemento a que se refere.
- **Doze resoluções do 1º EE de Circuitos 1 usavam um método diferente do que
  o enunciado manda.** Nas questões de superposição, o enunciado fixa o método
  de cada subcircuito ("o circuito com a fonte de tensão deve ser resolvido pela
  Análise de Malhas e o com a fonte de corrente pela Análise de Nós"), e nove
  delas (q02, q05, q08, q14, q18, q21, q28, q31, q35) resolviam um dos
  subcircuitos pelo outro método — quase sempre por supernó onde se pedia
  malhas; a q05 chegava a anunciar malhas no título e fazer LKC. E três que
  pedem "dois métodos quaisquer" (q10, q25, q39) faziam os dois por nós, sendo
  o segundo só uma LKC num outro nó. Todas foram refeitas pelo método pedido
  (o segundo método das três é agora análise de malhas), com supermalha onde a
  fonte controlada de corrente cai no ramo comum. **Nenhuma resposta mudou**:
  cada sistema novo foi resolvido em frações exatas e conferido contra o
  circuito completo.
- **Uma frase quebrada na conferência de potência da q10**, que tinha ficado
  com um pedaço de fórmula pela metade ("absorvem $2(16)^2/\ldots$ — direto").

## [2.15.0] — 2026-09-09

### Adicionado

- **Complementos de Matemática, a sétima cadeira: 84 questões e 27 seções de
  teoria.** `MAT07 · 60h`, a disciplina de variáveis complexas, séries de Fourier,
  transformada de Laplace e EDP. O sumário segue os **18 itens** do conteúdo
  programático oficial que veio no acervo, em duas unidades: da 1ª, números
  complexos até resíduos; da 2ª, EDO por séries até separação de variáveis.
- **Uma seção que a ementa não lista, e a página diz isso na primeira linha:**
  funções **Gama e Beta**. Três quesitos do acervo só saem por elas — duas
  integrais impróprias do 2º EE de 2023.2 e uma da 2ª chamada — e a transformada
  de Laplace de $x^n$ com $n$ não inteiro não se escreve sem a Gama.
- **84 questões**, um commit cada: **37 no 1º EE** (2023.2, 2ª chamada de 2023.2,
  2024.2, 2025.2 e 2026.1), **34 no 2º EE** (2023.2, 2ª chamada de 2023.2, 2024.1,
  2024.2, 2025.2 e 2026.1) e **13 na final** (2024.2, 2025.2 e 2026.1).
- **A grade acende Complementos em sete nós**, no 4º período de Automação (2021.1
  e 2010), Mecânica, Eletrônica (2019 e 2012) e Telecom (2019 e 2010). **Nenhum
  pré-requisito foi tocado**: cada curso os define de forma diferente, e a ementa
  da disciplina divergia de todos eles. Fica registrada também a divergência de
  nome entre os PPCs — Automação 2021.1 escreve "Complementos **da** Matemática",
  as outras seis escrevem "**de** Matemática".

### Corrigido

- **Os cartões do índice da grade não ficavam da mesma altura.** Em tela
  estreita a frase de Civil quebrava em três linhas e a dos vizinhos em duas, e
  os cartões da mesma fileira terminavam em alturas diferentes; em tela larga o
  desalinhamento não aparecia. O `<section>` de cada curso já recebia a altura
  da fileira, mas ela sobrava vazia embaixo: agora ele é coluna flex e a grade
  de cartões leva `flex: 1` com `grid-auto-rows: 1fr`. Conferido renderizando a
  página em 820, 1366 e 1920 px.
- **O cartão comparava duas cargas horárias e a frase não se explicava.** Dizia
  "São 3915h em disciplinas, num curso de 4350h" — a soma da matriz contra o
  total do curso, o que só acontece em Civil e levantava uma pergunta sem
  resposta. Agora mostra uma informação só, igual em todos: a **carga horária
  total do curso**. A mesma frase na página de cada grade foi alinhada.
- **A carga horária total de Civil 2021.1 era 4350h, e é 4035h.** O PPC traz
  duas tabelas-resumo, e o número vinha da errada: a Tabela 21 é o resumo da
  matriz de **2012.1**; a Tabela 26, do perfil **2021.1**, declara TOTAL 4035, e
  o §7.5a repete "a carga horária total proposta no curso é de 4.035 horas". O
  comentário no YAML registra a composição declarada e o fato de as parcelas
  somarem 3975, não 4035 — o PPC tem 60h de folga na própria tabela.
- **Dois erros de conta na teoria nova**, os dois achados ao converter o quesito
  correspondente e conferir contra fórmula fechada: as raízes de $z^2+\tfrac83z+1$
  na seção de integrais por resíduos (são $\tfrac{-4\pm\sqrt7}{3}$, não $-3$ e
  $-\tfrac13$, que pertencem ao caso $a=5$ da 2ª chamada), e um termo de seno a
  mais no exemplo de inversa de Laplace, que vinha de comparar dois coeficientes
  em vez de três.

### Notas de acervo

- **Oito divergências de gabarito** ficaram registradas na própria questão, com a
  conta refeita: uma condição que **não tem solução** e cujo próprio gabarito diz
  isso ($f(i)=-i$ com $u$ que impõe $\operatorname{Re} f(i)=5$); um caso resolvido
  só para $y\ne0$, perdendo duas das quatro soluções de $z^2=\bar z$; um sinal
  trocado na conjugada harmônica de $\cosh y\cos x$; uma condição inventada
  ligando o raio da curva ao parâmetro; uma fração parcial fatorada com o sinal
  invertido; uma série de $e^{1/z^2}$ escrita com sinais alternados; e um gabarito
  que chama de "par" uma onda quadrada ímpar — este último sem efeito no valor.
- **Duas questões do acervo põem a singularidade exatamente SOBRE a curva** de
  integração ($|z|=2$ com polo em $z=2$, e $|z|\le\pi$ com polo em $\pi$). Em
  ambas o valor sai certo por outro motivo, e a questão anota o problema formal.

## [2.14.0] — 2026-09-09

### Adicionado

- **Fenômenos de Transporte, a sexta cadeira: 97 questões e 29 seções de teoria.**
  O acervo de provas foi **esgotado**: os seis 1º EE (2022.1, 2023.2, 2024.2,
  2025.1, 2025.2, 2026.1), os seis 2º EE (2018.1, 2022.1, 2022.2, 2023.1,
  2023.2, 2024.2), as duas provas do Prof. Adérito nas turmas EM e 4E, as cinco
  segundas chamadas (2018.1 nas turmas CM e KT, 2022.1, 2023.1 e 2023.2), as
  duas finais (2023.1 e 2023.2) e o que os dois bancos de dissertativas tinham
  de novo.
- **Quatro seções novas de teoria para a 2ª unidade**, que as provas cobravam e
  o conteúdo não tinha: condução em esferas e o **raio crítico de isolamento**
  ($k/h$ no cilindro, $2k/h$ na esfera); condução **com geração** e as três
  **condições de contorno** pelo nome (Dirichlet, Neumann, Robin); **convecção**
  natural contra forçada com Nusselt, Prandtl e Grashof; e os três **fluxos de
  massa** — difusivo, convectivo e absoluto.
- **A grade liga Fenômenos em nove nós**, em Civil, Automação, Mecânica,
  Eletrônica e Telecomunicações. Nos perfis antigos a cadeira aparece como
  *Mecânica dos Fluidos*, e os dois nós levam nota explicando que o conteúdo de
  fluidos é o mesmo — a transferência de calor, que aqui vem na 2ª unidade, ali
  é a cadeira Transmissão de Calor, do 6º período.

### Corrigido

- **O PDF do mapa da grade saía com o desenho minúsculo num canto quando gerado
  no telefone.** No celular a grade abre em modo lista, e o `definirModo("quadro")`
  do botão de PDF agenda um redesenho que reaplicava o zoom de ajuste da tela
  (uns 17%) **depois** da limpeza da escala: as dimensões eram medidas no tamanho
  natural e a pintura saía reduzida. Três barreiras: esperar o redesenho agendado,
  um cadeado que desliga `aplicarEscala` durante a exportação, e `width`/`height`/
  `style` passados ao `html-to-image`, que os aplica no clone.
- **Onze figuras de Fenômenos não correspondiam ao que o enunciado descrevia.**
  Todas as 69 figuras das questões foram conferidas uma a uma, cada uma ao lado
  do próprio enunciado, e onze foram refeitas: no q05 e no q06 do 1º EE o
  manômetro media alturas que não eram as da solução (no q06 os dois meniscos
  estavam no mesmo nível, com a cota de $h$ marcada ao lado); no q29 do 2º EE o
  fluxo em $z$ entrava e saía pela **mesma** face e o de $y$ apontava contra o
  eixo; no q23 do 2º EE os dois perfis não se cruzavam, apesar de $C_A$ acabar
  em 16 e $C_B$ em 24; no q01 da final o pseudoplástico e o dilatante estavam
  cada um do lado errado da reta newtoniana. As outras seis eram rótulo cortado
  pela borda, chamada de cota apontando para o bloco vizinho, ou texto que se
  lia como grandeza física quando era só o eixo do desenho.

### Notas de acervo

- Nove **divergências de gabarito** ficaram registradas na própria questão, com
  a conta refeita: dígitos trocados (46,19 impresso como 49,19), `1 atm` usado
  como $10^5$ numa linha e $1{,}013\times10^5$ na seguinte, um raio de 12 cm
  escrito como 0,13 m, e o rendimento de uma turbina dividido em vez de
  multiplicado. Em todos os casos o valor cobrado na prova está indicado.
- Dois arquivos que o índice do acervo dava como perdidos **estavam inteiros**:
  a prova de 2022.1 do 1º EE (as páginas escaneadas vinham embutidas como JPEG
  num PDF cujo texto era só um print de links do Drive) e a prova de 2022.2 do
  2º EE.

## [2.13.0] — 2026-09-08

### Adicionado

- **Circuitos Elétricos 1 está completa: 128 questões** (1º EE 43, 2º EE 69,
  final 16), com as 24 seções de teoria e a divisão 1º/2º EE marcada no sumário.
  O acervo de provas foi **esgotado** — todas as provas do 1º e do 2º EE, as três
  segundas chamadas do 2º EE e as oito finais, na medida em que os PDFs permitem.
- **Onde o gabarito não existia** (2024.2, 2025.1, 2025.2 do 2º EE e as finais),
  a resolução é própria e cada resposta foi conferida em $t = 0$ pela LKC/LKT e em
  $t \to \infty$ pelo regime permanente; a nota "Sobre o gabarito" de cada questão
  diz isso em voz alta.
- **O cartão social se atualiza sozinho.** `.githooks/pre-commit` roda
  `cartao-social.mjs --se-preciso` quando o commit toca `src/content/` e inclui o
  HTML e o PNG no **mesmo commit** — antes disso os três números viviam atrasados
  e derrubavam o CI. `npm run ganchos` instala o gancho (uma vez por cópia do
  repositório); a flag respeita a mesma folga de 5% do `npm run verificar`, para
  não gerar um PNG novo a cada questão.

### Corrigido

- **`2ee/q11` e `2ee/q12` estavam atribuídas a 2023.1 — são de 2022.1.** O arquivo
  do acervo tinha o nome trocado, e o cabeçalho manuscrito da resolução repetia o
  erro. No caminho descobriu-se que `Circuitos1_2EE_2023.1 - Prova.pdf` é uma
  segunda cópia da prova de 2022.1: **não existe 2º EE de 2023.1 no acervo**.
- **Três divergências entre enunciado e resolução**, agora documentadas dentro da
  própria questão em vez de escondidas: 2015.1 Q3 (a resolução usa 4 Ω onde o
  enunciado traz 10 Ω), 2024.1 Q3 (5 H contra 2 H — muda o caso de amortecimento)
  e 2017.1 2ª chamada Q2 (a resolução escreve $A = -1/32$ onde a subtração dá
  $29/32$).
- **Dois quesitos mal-postos, recuperados com a leitura que os torna coerentes:**
  2022.1 Q3 (a chave só fecha se comutar o **capacitor**, não o nó do indutor) e
  2017.2 2ª chamada Q2 (a chave isola uma fonte de corrente, e então $di_L/dt$ e
  $dv/dt$ ficam indeterminados — a questão traz os quatro valores que fecham e diz
  por que os outros dois não existem).
- **A cadeira de Circuitos 1 ainda dizia "Construção do curso em andamento"**
  na descrição, na página inicial e no card — mesmo depois de completa.

- **"Limpar progresso" não apagava o tempo do cronômetro.** O aviso promete
  "marcações e tempos", e as marcações iam — o tempo ficava. Duas causas, uma
  para cada estado do cronômetro:
  - **pausado:** o `sincronizar()` repintava o mostrador com o valor guardado
    em MEMÓRIA (`c.base`), não com o do armazenamento. Agora, com o cronômetro
    pausado, o armazenamento manda — o que também acerta o caso de apagar em
    **outra aba**, que não manda detalhe no evento.
  - **rodando:** um cronômetro em curso só é gravado ao pausar, então não há
    como descobrir pelo armazenamento que ele deveria parar. O evento
    `nabla:progresso` passou a dizer **o que** aconteceu (`{ limpou: cadeira }`)
    e o cronômetro reage: para o intervalo, zera e volta o rótulo para
    "Cronometrar" — não "Retomar", porque não há mais nada acumulado.
- Entram **13 verificações** no `testes/ferramentas.test.mjs`, agora com
  relógio controlado (sem ele os cliques caíam no mesmo milissegundo e o tempo
  arredondava para zero, medindo um cenário que não existe usando o site).
  Conferi que 7 delas falham se a correção for desfeita.

- **O cronômetro de cada questão nunca funcionou.** Clicar em "Cronometrar"
  não fazia nada. A causa: o `sincronizar()` punha `data-status` no
  `<article class="questao">`, e o roteamento do clique procurava
  `[data-status]` **subindo** a árvore. Com o atributo no cartão, ele virava
  ancestral de tudo lá dentro, casava primeiro e o clique do cronômetro caía
  no ramo de status — que não achava a barra e voltava sem fazer nada. Os
  botões "Acertei / Errei / Revisar" continuavam certos porque neles o
  `closest` casa no próprio botão.
- Esse atributo no cartão **não era lido por ninguém** (o filtro do painel lê
  o módulo `progresso`, não o DOM; a barra colorida vem da classe), então era
  só a armadilha: foi removido. E os seletores de clique passaram a exigir a
  tag — `button[data-status]`, `button[data-cron]` —, o que impede um
  contêiner de se passar por controle.
- Entra com **teste de regressão** (`testes/ferramentas.test.mjs`, 11
  verificações): um DOM mínimo em que o cartão tem `data-status` de propósito,
  para provar que o clique do cronômetro chega ao seu ramo mesmo assim.
  Verifiquei que ele falha se o seletor for afrouxado de volta.

- **O cartão de prévia dos links estava desatualizado — e era o que aparecia
  no WhatsApp.** Ele dizia "147 questões de prova" e "43 seções de teoria",
  números de antes de Dinâmica entrar; o site já tinha **226** e **72**. O
  cartão foi regerado, e agora bate.
- O motivo de ter passado meses errado é que **nada obrigava** o cartão a
  acompanhar o conteúdo: os números são escritos à mão no
  `arte/social-card.html`. Então o `npm run verificar` passou a **comparar** os
  três números do cartão com a contagem real do site e a falhar se divergirem
  — e a exigir que o PNG seja mais novo que o HTML, senão o número está certo
  na fonte e errado na imagem, que é justamente a que circula. Como o
  `verificar` é passo do CI, um cartão desatualizado não chega mais ao ar.

## [2.12.0] — 2026-08-21

### Corrigido

- **A cadeira de Dinâmica estava montada da ementa errada.** Eu usei a de
  *Mecânica Geral 2 (MEC02)*, do curso de Mecânica Industrial — o documento
  cujo rodapé ainda diz "MEC01". A ementa vigente é a de **DINÂMICA**:
  pré-requisito Estática, co-requisito Equações Diferenciais (que é
  exatamente o que os nós das matrizes de 2021 dizem), e bibliografia com o
  Hibbeler 14ª ed. A cadeira passa a se chamar só **Dinâmica**, com a
  descrição e a estrutura tiradas do documento certo.
- Isso também **resolveu a divergência** que eu tinha registrado entre ementa
  e prova. O conteúdo programático real tem cinco itens, e o **item 2 é
  "dinâmica de um ponto material: equações de movimento e forças de
  vínculo"**, logo depois da cinemática — leis de Newton *são* matéria do
  1º EE. Não era a prova fugindo da ementa; era eu com a ementa antiga.

### Adicionado

- **Cinco seções de teoria**, fechando os dois primeiros itens do conteúdo
  programático: componentes normal e tangencial (com raio de curvatura),
  coordenadas polares, equações do movimento e a 2ª lei, forças de vínculo e
  atrito, e movimento circular.
- **Quatro questões do 1º EE** que a teoria nova destravou: velocidade mínima
  no topo da circunferência, bloco sobre suporte móvel com atrito, ângulo de
  repouso na rampa e raio de curvatura do jato d'água. São **8 questões** de
  Dinâmica agora.
- As unidades da teoria passam a ter o nome do conteúdo programático —
  "Cinemática do ponto material" e "Dinâmica do ponto material" — em vez de
  "1ª/2ª Unidade".
- **A teoria de Dinâmica ficou completa: 29 seções**, cobrindo os cinco itens
  do conteúdo programático. As 17 novas vêm em três unidades:
  - *Trabalho e energia* — trabalho de uma força (constante, peso, mola e
    força variável), princípio do trabalho e energia cinética, energia
    potencial, conservação da energia mecânica e potência com eficiência.
  - *Impulso e momento linear* — impulso e momento, conservação num sistema de
    partículas, colisão central direta com coeficiente de restituição,
    colisão oblíqua na linha de impacto, e momento angular sob força central.
  - *Movimento plano do corpo rígido* — translação e rotação de eixo fixo,
    análise de velocidade relativa, centro instantâneo de rotação, análise de
    aceleração relativa, momento de inércia com eixos paralelos, equações do
    movimento plano e o teorema da energia com a parcela de rotação.
- **A cadeira de Dinâmica ficou completa: 56 questões**, nas três provas.
  Saíram de todo o material que eu tinha — inclusive as fotos, os PDFs
  escaneados e os gabaritos manuscritos, que só se leem como imagem.
  - **1º EE (24 questões)**: os quatro tipos de aceleração variável
    ($a = -2v^3$, $-k/x$, $kt$ e $10 - 0,9v^2$), quatro vínculos por cabo —
    duas delas com o trator, em que a corda cresce como raiz —, raio de
    curvatura, o ângulo que maximiza a **área** da trajetória, o esquiador na
    parábola, o anel na barra girando, onde a caixa abandona o arco, a
    resultante em módulo $\sqrt5\,mg$ no movimento circular, e as dez
    afirmativas de verdadeiro-ou-falso de 2025.2.
  - **2º EE (26 questões)**: trabalho e energia com força variável, os dois
    tipos de colisão (direta e oblíqua), explosão de projétil, momento
    angular, três questões de corpo rígido (engrenagem planetária,
    cremalheira e haste com cursor), o cilindro que rola na parábola, a
    corrente que escorrega do tubo (a única em que a altura é a do **centro de
    massa** de um arco) e a prancha articulada que lança a bola no cesto.
  - **Final (6 questões)**: bobina com raio de giração, o ginasta e a
    conservação do momento angular, o impulso de $F = 5^t t^2$, e as três do
    simulado de 2025.
- Fontes: 2021.2 (Prof. Rogério), 2022.1 e 2022.2, 2023.1 (Profs. Osmundo e
  Maciel), 2024.1 e 2024.2 (Prof. Paulo Roberto), 2025.1, 2025.2 (Prof.
  Leonardo), a 2ª chamada, a prova em branco sem data, o simulado da final e
  as listas de energia.
- **Mais 23 questões, agora das listas de exercícios** — as que são problemas
  do **Hibbeler 14ª ed.**, com o número do problema na procedência de cada
  uma. O enunciado foi reescrito com todos os dados no texto (não só na
  figura), e cada resolução foi feita e conferida do zero. São **79 questões**
  de Dinâmica no total.
  - Cinemática (Cap. 12): os quatro tipos de aceleração variável em forma
    canônica, o gráfico $a$–$t$ do trem-bala, a trajetória helicoidal — que
    tem velocidade escalar constante e aceleração não nula — e o arremesso de
    basquete.
  - Cinética (Cap. 13): a caixa que desliza no carrinho preso pela corda (onde
    a massa do carrinho é distrator), o bloco sobre placa com dois atritos e
    deslocamento relativo, a força $100\,t^{3/2}$ que só vence o atrito
    estático em $t = 1{,}57\ \mathrm{s}$, o bloco na bandeja com mola, o carro
    no morro parabólico, o bloco no cone e o caixote na rampa parabólica.
  - Trabalho e energia (Cap. 14): a demonstração de que $v = \sqrt{2gh}$ em
    trajetória lisa de forma **arbitrária** — que é a origem de todo o resto
    da unidade —, a força $50\sqrt{s}$ com atrito, a caixa no semicilindro, o
    anel com corda de tração constante (trabalho = tração × encurtamento), a
    mola de disparo na pista circular, o ciclista, a caixa que sobe e para, o
    *Raptor* de trilho externo (que explica por que existe o cinto) e o
    cilindro entre duas molas.

### Corrigido no material-fonte

- Dois arquivos do zip estavam na pasta errada, e a alocação no site segue o
  **conteúdo**, não o nome do arquivo: o "2024.1 — Gabarito manuscrito" é o
  gabarito da prova de **2024.2**, e as páginas 3 e 4 das fotos da final são
  de uma **2ª Avaliação** (o cabeçalho diz isso).
- A força da Q3 da final de 2024 é mesmo $F = 5^{t}\,t^{2}$, e não $5t^2$: eu
  ia tratar como erro de digitação, mas o gabarito manuscrito integra por
  partes duas vezes e carrega $\ln 5$ até o fim.
- Onde a prova se contradiz, a nota fica na questão: a de 2024.2 chama o corpo
  de "disco" e depois de "esfera" — adotei disco, que é o que está declarado
  com a massa, e registrei o outro resultado.
- As listas dos Profs. Paulo Roberto e Leonardo são **páginas escaneadas do
  Hibbeler**. Elas entraram com o número do problema declarado na procedência
  ("Lista · Hibbeler 13.76"), enunciado reescrito e resolução própria — não
  cópia do livro nem do manual de soluções. As três questões de energia que
  também entraram vêm de listas de banca brasileira, não do livro.

### Corrigido

- **A etiqueta do tema transbordava o cartão no celular.** Ela é uma frase
  ("Bobina e bloco · Equações do movimento com raio de giração") dentro de uma
  pílula com `white-space: nowrap`, então esticava a linha e vazava pela
  direita. O `nowrap` continua sendo o certo para as pílulas curtas — "1º EE",
  "2,5 pts" ficariam ridículas quebradas —, então o tema ganhou uma classe
  própria que quebra em várias linhas.
- **Matemática em linha rachava no meio.** `$I_O$` virava "I" numa linha e "O"
  na outra. A causa é o espaço de largura zero que o KaTeX põe dentro da pilha
  de subíndice: para o navegador, é oportunidade de quebra. O `nowrap` agora
  vai no `.katex .base` — o átomo é indivisível, e as quebras que o KaTeX cria
  de propósito (depois de relação ou operador) continuam valendo. Pôr no
  `.katex` inteiro também resolvia, mas aí cinco fórmulas longas passavam a
  estourar a janela; foi medido antes de decidir.
- **Onze rótulos de figura estavam cortados pela borda do `viewBox`** — em
  Cálculo 3, Eletromagnetismo, EDOs e Dinâmica. Achados medindo o `getBBox()`
  de cada `<text>` no navegador, nas 18 páginas e em cinco larguras de janela
  (320 a 1366 px). Hoje não sobra nenhum.

### Alterado

- `scripts/cabecalho.mjs` passou a olhar os primeiros 8.000 caracteres, e não
  2.000, para decidir se um arquivo já tem cabeçalho. Em `.mdx` o cabeçalho vem
  **depois** do frontmatter, e o da teoria de Dinâmica agora lista 29 seções.

## [2.11.0] — 2026-08-21

### Alterado

- **A home usa a largura da página**, como os mapas e o índice das grades já
  usavam. Estava presa na coluna de leitura: quatro cadeiras apertadas no meio
  da tela, com a quarta caindo sozinha na linha de baixo, e margem vazia dos
  dois lados. Agora as quatro cabem numa fileira, e a grade de cartões vai
  enchendo à medida que entram cadeiras.
- **As cadeiras aparecem em ordem alfabética**, na home e na 404.

### Removido

- **O campo `ordem` da collection `cadeiras`.** Era um número escrito à mão que
  precisava ser renumerado a cada cadeira nova, e obrigava a uma decisão sem
  critério — "por que Cálculo 3 antes de Eletromagnetismo?". Alfabético não tem
  essa dúvida e não tem manutenção. O `getStaticPaths` da página de cadeira
  também perdeu a ordenação, que não aparecia em lugar nenhum.

## [2.10.0] — 2026-08-21

**Dinâmica entra no site.** Quarta cadeira, e a primeira que acende nós em
**oito** dos dez mapas de grade.

### Adicionado

- **Cadeira `dinamica` — Dinâmica (Mecânica Geral 2), MEC02.** Registrada com
  19 temas apontando para as seções da teoria.
- **Teoria da 1ª unidade**, sete seções na ordem da ementa oficial do MEC02:
  análise vetorial, movimento retilíneo, aceleração variável nos três casos
  (`a = f(t)`, `a = f(v)`, `a = f(s)`), movimento dependente por cabos,
  movimento relativo, movimento curvilíneo em coordenadas retangulares e
  movimento de projétil.
- **Quatro questões do 1º EE**, das provas de 2022.1 e da 2ª chamada, com
  gabarito e resolução passo a passo — as que a teoria já publicada cobre.
- **Ligação com as grades.** Dinâmica (ou Mecânica Geral 2, o nome antigo)
  existe em oito das dez matrizes mapeadas, e agora todas elas abrem a página
  da cadeira a partir do nó: Civil 2021 e 2011, Automação 2021 e 2010,
  Mecânica 2021 e 2012, Elétrica Eletrônica 2020 e Telecomunicações 2021.
- `public/curso.html` passa a conhecer a cadeira nova, e o teste da ponte
  cobre isso: cadeira no conteúdo sem entrada na ponte quebra o `npm test`.

### Em andamento

O material que ele mandou tem 25 PDFs e 11 imagens. Nove arquivos têm texto
extraível; **catorze são escaneados ou foto — cerca de 70 páginas** que só se
leem como imagem, incluindo gabaritos manuscritos e provas fotografadas.
Faltam a teoria da 2ª unidade (cinética, energia, corpos rígidos) e as
questões dos 2º EE, da final e das listas.

## [2.9.0] — 2026-08-21

### Adicionado

- **`manifest.webmanifest`.** `icone-192.png` e `icone-512.png` eram arquivo
  morto — ninguém os referenciava. É o manifesto que faz o Android oferecer
  "adicionar à tela inicial" e que diz com que cor pintar a tela enquanto o
  site abre. Declarados sem `maskable`: as pontas do ∇ ficam fora do círculo
  de 80% que uma máscara circular preserva.
- Content-Type do manifesto no `public/_headers`: sem ele, o navegador ignora
  o arquivo em silêncio.

### Alterado

- **Os ícones de tela inicial perderam a placa azul.** O traço já tinha
  afinado na 2.1.1, mas o que se via ainda era a etiqueta azul de destaque.
  Agora o fundo é o **papel escuro do site**, com o ∇ no tom claro — o ícone
  da tela inicial virou o site. Fundo continua havendo, e não é por contraste
  com o tema: ícone de lançador cai sobre papel de parede que ninguém
  controla, e o iOS ainda preenche de preto o que for vazado em
  `apple-touch-icon`. Também saiu o canto arredondado, que iOS e Android
  desenham por cima do nosso.
- **O cartão de prévia ganhou moldura.** Cartão escuro sem borda, no painel do
  GitHub em tema escuro, parece uma caixa vazia. A linha fina garante um
  limite visível em qualquer chrome.

## [2.8.0] — 2026-08-21

**Telecomunicações, as duas matrizes, e o cartão de prévia.** Dez mapas no ar,
cinco cursos — 645 disciplinas e 646 requisitos.

### Adicionado

- **Mapa da grade de Engenharia Elétrica de Telecomunicações, matriz 2021**:
  67 componentes e 72 requisitos, da revisão de 2021 do projeto pedagógico.
- **Mapa da grade de Engenharia de Telecomunicações, matriz 2010**: 65
  disciplinas e 67 requisitos. **É o PPC que mais fecha de todos os dez
  lidos**: os três ciclos resolvem sem ambiguidade nenhuma, cada área das
  tabelas casando exatamente com as disciplinas pelo nome — inclusive a área
  "Circuitos Elétricos, 240h", que em Eletrônica 2012 ficou faltando uma.
- **Consulta do SIGA como fonte de códigos.** Ele mandou uma consulta ao
  perfil `EL03-1`, com código, CH e período de cada componente. Aquela matriz
  não é nenhuma das duas mapeadas — tem 4155h — mas serve de fonte para o
  registro compartilhado, e rendeu bem mais que Telecom: **Eletrônica 2012
  saiu de 31 para 44 códigos**, Eletrônica 2020 de 31 para 39, e Telecom 2021
  nasceu com 45.
- **Cartão de prévia dos links**, `public/social-card.png`, 1280×640 gerado de
  `arte/social-card.html` pelo Chrome headless. Serve de prévia do
  repositório no GitHub e de `og:image` do site — agora todo link
  compartilhado no WhatsApp, Telegram, Discord ou Twitter abre com cartão.
  As fontes vão embutidas em base64, então o cartão sai igual em qualquer
  máquina, sem depender do que está instalado nela.
- `og:` e `twitter:card` no `Base.astro`. A URL da imagem tem de ser
  absoluta — caminho relativo é ignorado por todos —, e é para isso que
  `site` existe no `astro.config.mjs`.

### Alterado

- `npm run cabecalhos` passa a conferir `arte/` e o `README.md` também.

## [2.7.0] — 2026-08-21

**Engenharia Elétrica Eletrônica, as duas matrizes.** Oito mapas no ar, quatro
cursos — 513 disciplinas e 507 requisitos.

### Adicionado

- **Mapa da grade de Engenharia Elétrica Eletrônica, matriz 2020**: 66
  componentes e 66 requisitos. A Tabela 6 desse PPC marca cada componente com
  o **núcleo** e com a **dimensão** (ensino ou extensão), e é aí que está a
  pegadinha das contas: a CH das componentes de extensão sai do núcleo e vai
  para o balde da Extensão. Somando as EXT de volta, os três núcleos fecham
  nos números da Tabela 1.
- **Mapa da grade de Engenharia Eletrônica, matriz 2012**: 66 componentes e 69
  requisitos, de quando o curso se chamava só **Engenharia Eletrônica**. As
  duas aparecem juntas sob o nome novo, como as de Mecânica.
- A Tabela 11 do PPC de 2012 tem o formato mais legível dos oito documentos
  lidos: cada disciplina traz `Pré-req:` e `Co-req:` escritos **por nome**, em
  linhas próprias, sem coluna estreita para quebrar.

### Alterado

- **README atualizado.** Dizia "1 mapa de grade" e descrevia a publicação pelo
  painel da Cloudflare com `wrangler deploy`, que saiu na 2.0.0 — agora
  descreve o GitHub Actions, os segredos que ele usa, e ganhou uma seção sobre
  o gerador das grades: que ele confere a transcrição contra os números do
  próprio PPC e aborta sem gravar se alguma conta não fecha, e como funciona a
  herança de códigos por nome.

### Corrigido

- No PPC de 2020, Princípios de Comunicações tem como pré-requisito
  **Antenas**, que é uma *eletiva*: componente obrigatória não pode depender de
  eletiva, e a aresta apontaria para fora da matriz. Descartada, com nota no nó.
- Ainda nele: Metodologia Científica pede "Port" (truncado, é Português
  Instrumental), Engenharia de Segurança lista dois pré-requisitos sem
  separador, e Instalações Elétricas pede "Circuitos 2".

## [2.6.0] — 2026-08-21

**Cruzamento de códigos entre os cursos.** A matriz de Mecânica 2021 saiu de
nenhum código para 44.

### Adicionado

- **Registro compartilhado de códigos.** Um PPC pode não publicar código
  nenhum — o de Mecânica 2021 diz que eles "são gerados automaticamente pelo
  sistema de gestão acadêmica - Siga" e não os lista. Mas a mesma disciplina
  aparece noutro curso, e lá o código está escrito: Química é `QUIM0002` tanto
  em Automação quanto em Mecânica Industrial. Agora as grades sem código
  herdam por nome das que têm, e **44 das 59 disciplinas** de Mecânica 2021
  ganharam código de verdade.

  Três regras impedem que isso vire chute:

  1. **Só o registro atual da UPE.** `MATM0018` e `PFC00001` entram; os
     códigos curtos dos PPCs antigos (`MAT01`, `ECA10`, `INF01`) não — são
     locais de cada curso e de cada época, e `MAT01` quer dizer coisas
     diferentes em documentos diferentes.
  2. **Nome com códigos divergentes não herda nada.** Isso acontece de
     verdade: Resistência dos Materiais é `MCTR0005` em Automação e
     `RMAT0001` em Mecânica, porque cada pleno registra o seu componente. Só o
     que é unânime passa — e o código da **outra matriz do mesmo curso** tem
     prioridade sobre o de outro curso.
  3. **Estágio, PFC e atividades complementares só herdam do próprio curso.**
     São componentes administrativos, registrados por pleno. Foi essa regra
     que impediu o PFC de Mecânica de receber o código do PFC de Automação.

- Singular e plural caem na mesma chave, e as abreviações das tabelas também:
  "Máquina de Elevação" acha "Máquinas de Elevação", e "Complementos de
  Matemática" acha "Complementos da Matemática".
- O gerador **lista quem ficou sem código**, em vez de só contar. São 15 em
  Mecânica 2021 e 15 em Automação 2021 — as que nasceram no perfil novo e não
  existem em nenhum outro curso mapeado.

## [2.5.0] — 2026-08-21

**Engenharia Mecânica, as duas matrizes.** Seis mapas no ar, três cursos.

### Adicionado

- **Mapa da grade de Engenharia Mecânica, matriz 2021.1**: 64 disciplinas e
  66 requisitos. É o PPC de melhor estrutura dos cinco lidos até aqui — a
  Tabela 7 traz área, pré, correquisito, tipo, período e CH de uma vez, e a
  matriz sequencial repete tudo com uma coluna a mais, o **núcleo** de cada
  disciplina, o que dispensa reconstruir a categoria a partir de somas.
- **Mapa da grade de Engenharia Mecânica, matriz 2012**: 64 disciplinas e 53
  requisitos, de quando o curso se chamava **Engenharia Mecânica
  Industrial**. As duas aparecem juntas sob "Engenharia Mecânica": é o mesmo
  curso, renomeado.
- Nesse PPC de 2012 a Tabela 18 diz o ciclo de cada disciplina **pela cor da
  célula** — laranja é básico, verde é específico, o resto é essencial. Cor
  não sai no `pdftotext`; foi preciso ler as páginas como imagem. As três
  cores somam 1515h, 1200h e 885h, exatamente o que a Tabela 13 declara.
- Conferência da **CH que libera o PFC**: o PPC de 2021 imprime a conta feita
  (80% de 3.600h = 2.880h), então ela é checada como as outras.

### Alterado

- **`estagioFracao` virou opcional.** O PPC de Mecânica Industrial não publica
  piso de carga horária para o estágio: ele é liberado por pré-requisito. Onde
  não há regra, o mapa não mostra régua de porcentagem — pôr 0.6 "por
  analogia" com os outros cursos inventaria uma exigência que não existe.
- **O rótulo da régua de CH segue a disciplina marcada**, em vez de dizer
  sempre "Estágio". Em Engenharia Mecânica quem exige 80% do curso
  integralizado é o **Projeto Final de Curso**, e é isso que o mapa diz.
- O gerador aceita declarar um **co-requisito recíproco** esperado. Ele é
  quase sempre erro de transcrição, e a checagem continua valendo para todos
  — mas em Mecânica Industrial, Economia Empresarial e Gestão da Qualidade
  são co-requisito uma da outra de propósito, e as duas linhas do PPC dizem
  isso.

### Corrigido

- No PPC de Mecânica Industrial, Física 2 e Mecânica Geral 1 apontam para
  "FIS01", código do registro antigo da UPE que não existe naquela matriz; o
  real é FISC0011, Física 1.
- No de 2021, Cálculo Vetorial aparece como correquisito de si mesma, e
  Elementos de Máquinas 2 como pré-requisito de si mesma na sequencial (a
  Tabela 7 diz Elementos de Máquinas 1, que é o encadeamento real).

## [2.4.0] — 2026-08-21

**A página larga passou a ser larga de verdade.** O `largura="ampla"` nunca
tinha largado nada; a barra do topo virou a mesma em todas as abas.

### Corrigido

- **`largura="ampla"` não fazia efeito nenhum.** `.pagina` traz
  `margin: 0 auto` e o `<body>` é uma coluna flex — e margem automática no eixo
  transversal **desliga o `stretch` do item flex**. Sem largura explícita, o
  `<main>` deixava de ocupar a linha e passava a abraçar o próprio conteúdo:
  710px, a coluna de leitura mais o padding, sempre, em qualquer janela. Um
  `width: 100%` em `.pagina` resolve.
- Isso era também **a causa raiz do transbordo horizontal do mapa da grade**,
  aberta desde a Fase 5: como o `<main>` abraçava o conteúdo, ele esticava até
  os ~2100px do mapa e a página inteira rolava para o lado, e o
  `rolagem.clientWidth` media ~2080 em vez da janela. Medido agora numa janela
  de 1366: `main` 1351px, `rolagem.clientWidth` 1303px, documento sem
  transbordo. A blindagem que limitava a medida pela janela continua no lugar,
  agora como cinto e suspensório.
- No mapa, o parágrafo de ajuda saía **"aqui no site.No celular"** em telas de
  toque: o compilador come o espaço em branco entre o texto e a tag seguinte.

### Alterado

- **A barra do topo e o rodapé são sempre largos**, em toda página. Enquanto
  seguiam a `largura` do conteúdo, a mesma barra aparecia recuada na aba
  Cadeiras e rente à janela na aba Grade — a moldura do site mudando de lugar
  ao trocar de aba.
- O índice de `/grade/` ganhou **duas grades encaixadas**: os cursos lado a
  lado e, dentro de cada um, as suas matrizes lado a lado. Com dois cursos de
  duas matrizes dá um bloco 2×2 que enche a linha, em vez da coluna de quatro
  cartões empilhados no meio da tela.
- Texto de abertura do índice enxugado: era um parágrafo de cinco linhas
  explicando o que os selos dos cartões já dizem.
- No mapa, a nota das setas passa para a linha inteira, embaixo da legenda.
  Ela ia para a direita com `margin-left: auto`, o que funcionava enquanto a
  página era estreita; larga de verdade, ficava sozinha na outra ponta.

## [2.3.0] — 2026-08-21

**O perfil antigo de Civil**, e o índice das grades passando a usar a página
inteira.

### Adicionado

- **Mapa da grade de Engenharia Civil, matriz 2011**: 60 disciplinas e 60
  requisitos, do projeto pedagógico de 2011. São quatro mapas no ar agora —
  dois cursos, cada um com o perfil atual e o anterior.
- Conferência da **CH que libera o estágio**: este PPC imprime a conta feita
  ("60% da carga horária total do curso, ou seja, 2.322 horas"), então o
  script confere que o total e a fração transcritos dão o mesmo número.

### Alterado

- **O índice em `/grade/` usa a largura da página**, como os mapas já usavam.
  Estava preso na coluna de leitura, com os cartões apertados no meio e a
  tela vazia dos dois lados.
- **Índice agrupado por curso**, com um bloco por curso e um cartão por
  matriz. Numa lista solta o nome do curso aparecia duas vezes e a matriz —
  a única diferença entre os dois cartões — era a última coisa que se lia.
  Agora o cartão começa pelo selo **atual**/**anterior** e pelo número de
  disciplinas, que é o que se compara.
- Na página de uma matriz, o link para a **matriz irmã** aparece mesmo quando
  a grade não tem observação escrita: quem cai no perfil errado precisa da
  porta para o outro de qualquer jeito.

## [2.2.1] — 2026-08-21

### Alterado

- A cadeira **Fundamentos do Eletromagnetismo** passa a ser rotulada
  **"FÍSICA 2"**, que é como ela se chamava antes de a matriz de 2021 lhe dar
  o nome atual. Não era erro o rótulo anterior — é que "Física 2" é o nome
  pelo qual ela circula, e é o que aparece nos dois mapas de grade de
  Automação. O grafo da matriz de 2010 confirma qual é qual: o laboratório de
  Eletricidade Aplicada é co-requisito de Física 2, e Circuitos Elétricos 1 e
  Eletromagnetismo 1 a têm como pré-requisito. Física 3, nas duas matrizes, é
  ondulatória e termodinâmica.

## [2.2.0] — 2026-08-21

**A matriz de 2010 de Automação**, o perfil antigo, que ainda vale para quem
ingressou até 2020. Dois perfis do mesmo curso no ar ao mesmo tempo.

### Adicionado

- **Mapa da grade de Controle e Automação, matriz 2010.1**: 64 disciplinas e
  60 requisitos, do PPC de 2010. A fonte é um `.doc`, e sendo tabela de
  verdade — não linhas de um PDF — a **Tabela 18** dá código, nome, pré e
  co-requisito e CH por período, tudo de uma vez.
- Campo opcional `observacao` na collection `grade`: uma linha abaixo do
  título dizendo a quem a matriz se aplica. É o que faltava para duas
  matrizes do mesmo curso não se confundirem.
- Na página de uma matriz, **link para as outras matrizes do mesmo curso**.
  Quem cai na errada precisa de uma porta para a outra, não de voltar ao
  índice para descobrir que ela existe.
- No índice, selo **atual** / **anterior** quando um curso tem mais de uma
  matriz. Qual é a mais nova sai da ordenação das próprias matrizes do curso,
  sem campo novo no dado.
- **Conferência por período** no gerador: a soma de cada período contra o
  total que o PPC imprime para ele. É a checagem mais forte que existe aqui,
  porque uma CH digitada errada aparece na soma do período dela e em nenhuma
  outra. São 10 contas a mais por grade — 17 por grade, no total.

### Alterado

- `sigla` da grade passa a aceitar hífen, para `automacao-2010` poder existir
  ao lado de `automacao`.
- `scripts/extrair-grade-ppc.mjs` virou registro de várias grades:
  `node scripts/extrair-grade-ppc.mjs <sigla>` ou `--todas`. O que cada PPC
  chama de "obrigatórias" mudou de documento para documento — a Tabela 5 de
  2021 não lista Atividades Complementares e a Tabela 18 de 2010 lista — então
  cada grade declara o próprio recorte.

### Corrigido

- No PPC de 2010, Administração tem pré-requisito "ECN01", código que não
  existe na matriz; o real é ECM01, Engenharia Econômica. Mesmo tipo de erro
  do `FIS02` de Civil, e registrado do mesmo jeito: no script, com nota no nó.

## [2.1.1] — 2026-08-21

### Alterado

- **O ícone da guia perdeu a placa colorida e o traço afinou** de 4,2 para 2,6
  (em 32 de viewBox). Na fileira de guias, o que se via antes era um quadrado
  azul, não o nabla. Sem placa o traço pode afinar, porque não precisa mais
  vencer um fundo próprio — e 2,6 é exatamente o peso do ∇ do cabeçalho
  (2 em 24), então a guia e a marca do site passaram a ser o mesmo desenho.
  A 16px o traço antigo cobria 29,2% do quadro; o novo cobre 18,6%, com o
  vazado bem aberto.
- Sem placa, o contraste passa a depender da barra de guias: a cor do ícone
  agora segue `prefers-color-scheme` — o destaque do tema claro numa barra
  clara, o do escuro numa escura. É o tema do **sistema**, não o do site: a
  guia é do navegador, não da página.
- `public/icone-app.svg` passa a ser a fonte dos ícones de tela inicial, e é o
  único lugar onde a placa sobreviveu — ali ela não é recurso de contraste: o
  iOS não respeita transparência em `apple-touch-icon` e preenche de preto o
  que for vazado. O ∇ deles também afinou.

## [2.1.0] — 2026-08-21

**A grade de Automação.** A segunda grade do site — e a primeira montada a
partir de um PPC em PDF, não de um mapa que já existia.

### Adicionado

- **Mapa da grade de Engenharia de Controle e Automação**, matriz 2021.1: 64
  disciplinas e 71 requisitos, montado a partir do PPC do curso. É a segunda
  grade do site, e não exigiu código novo — só o YAML.
- `scripts/extrair-grade-ppc.mjs`, que gera a grade a partir da matriz
  transcrita do PPC e **confere a transcrição contra os totais que o próprio
  PPC publica**: CH por núcleo (1425h / 705h / 1470h), carga de extensão
  (510h), total das obrigatórias (3300h), e a coerência do grafo — requisito
  inexistente, requisito em período posterior, co-requisito recíproco. Se
  alguma conta não fecha, ele aborta sem gravar. Um erro de digitação numa
  carga horária deixa de ser um número errado no site.
- Índice dos mapas em **`/grade/`**. Com um curso só, a aba "Grade" no topo
  podia apontar direto para Civil; com dois, esse atalho passaria a esconder
  um deles.

### Alterado

- A aba "Grade" no topo agora vai para `/grade/`, não para `/grade/civil/`.
- No cabeçalho do mapa, a carga horária da matriz só é comparada à do curso
  quando as duas diferem. Em Automação a matriz cobre o curso inteiro, e
  "3600h de um curso de 3600h" só fazia reler a frase.


## [2.0.0] — 2026-08-21

**A virada.** O Nabla substituiu o site 1.x e está no ar em
<https://nabla-poli.pages.dev>. Esta é a primeira versão da série 2 que não é
pré-lançamento.

O que mudou, em uma frase: o site saiu de HTML escrito à mão, servido da raiz
de um repositório, para conteúdo tipado e validado no build, compilado e
publicado a cada push.

### Adicionado

- **Publicação no Cloudflare Pages** pelo GitHub Actions, com `astro check`,
  os testes, o build e `npm run verificar` rodando antes. Conteúdo com link de
  teoria apontando para o vazio, ou fórmula que o KaTeX não lê, não chega ao ar.
- `public/curso.html`, que traduz os endereços do formato antigo
  (`curso.html?curso=calculo3#calculo3-1ee-01`) para a rota atual, preservando
  a âncora — links guardados por alguém continuam chegando na questão certa.
- Página **404** com as cadeiras, as provas de cada uma e as grades: quem cai
  ali veio de link antigo ou digitou errado, e precisa de um caminho.
- Ícones do site: `favicon.svg`, `.ico` de reserva, `apple-touch-icon` e os
  192/512 para a tela inicial do celular.
- `npm run formulas`, que procura LaTeX que compila mas renderiza apertado.

### Alterado

- Nome, endereço e casa: **Responde Aí** → **Nabla**, de
  `arthurrazeved0.github.io/RespondeAi-Poli/` para `nabla-poli.pages.dev`,
  do GitHub Pages servindo a raiz do repositório para o Cloudflare compilando
  o `dist/`. Isso também tirou o código-fonte do ar: no modo antigo o Pages
  entregava a árvore inteira, `src/` e `package.json` inclusive.
- Os 162 arquivos do site 1.x foram aposentados. A tag `v1.0.0` guarda todos.
- `trailingSlash: "always"`, para o que o site gera ser o que o host serve — sem
  isso cada navegação gastava um redirecionamento 308.

### Corrigido

Achados testando no aparelho, depois da virada:

- **O favicon nunca funcionou.** O gerador de cabeçalho escrevia uma linha de
  hífens, e comentário XML não pode conter `--`: o SVG era mal formado e o
  navegador se recusava a renderizá-lo, desde a Fase 0.
- **As setas do mapa não apareciam**, e depois **sobrava barra de rolagem com o
  mapa já ajustado.** A segunda era `transform: scale()`, que afeta só a
  pintura — o mapa continuava ocupando os ~2100px originais no layout.
- **A página passava da largura da janela** na grade. Contido por limite duplo:
  a escala do mapa passa a considerar também `documentElement.clientWidth`, que
  não depende de ancestral nenhum.
- **Fórmulas que compilavam e saíam apertadas**: `\frac` com expoente nos dois
  termos, rótulo largo sobre `=`, e 16 fórmulas longas em linha que estouravam
  a coluna porque matemática em linha não quebra.
- O rodapé parava no meio da tela em página curta.
- A home repetia a grade, que já tem aba própria.
- Química entrou como pré-requisito de Fundamentos de Geologia: o PPC cita um
  código que não existe na matriz, e a disciplina aparecia liberada desde o
  primeiro período.

### O que fica para depois

Mais cadeiras, e as grades dos outros cursos da POLI — a collection já é
plural, então cada curso novo é um arquivo, sem código.

## [2.0.0-alpha.7] — 2026-08-21

Correções do mapa da grade, todas encontradas testando no aparelho.

### Corrigido

- **As setas não apareciam.** O mapa de cartões era montado com
  `raiz.querySelectorAll`, que pega os do quadro *e* os da lista. A lista vem
  depois no DOM e sobrescrevia as entradas; estando `display:none`, devolvia
  offset zero, e as 61 setas eram desenhadas de `(0,0)` a `(0,0)`. Sem erro no
  console, sem nada apontando a causa.
- **Setas voltaram a ter a cor da disciplina de origem**, como no fluxograma
  original. Era o que permitia seguir uma linha específica no meio de 61, e eu
  tinha reduzido tudo a uma cor só. Paleta de 12 tons com valores próprios
  para o papel e para a planta escura; um marcador de ponta por tom, porque
  marcador não herda o `stroke` de quem o referencia.
- Peso das setas em repouso baixado para 0,34 de opacidade: a informação
  principal do mapa são os cartões, e 61 arestas em peso cheio viram rabisco.
  No hover a cadeia acende e o resto quase desaparece. No PDF elas voltam ao
  peso cheio, porque no papel não há hover.
- **Moldura branca no PDF.** A página do jsPDF nasce branca e a imagem escura
  era colada com margem. Agora a página é pintada com a mesma cor da captura,
  e o tom do texto do cabeçalho vem da luminância dela.
- Cabeçalho do PDF dizia "matriz civil": passava-se a sigla no lugar do campo
  `matriz`, que faltava na interface `Grade` — por isso não aparecia como erro
  de tipo.

### Adicionado

- `testes/setas.test.mjs`: injeta o `cartao()` e verifica a geometria de
  verdade — que cada caminho sai da borda direita da origem, encosta na
  esquerda do destino, que nenhum colapsa em zero, que o co-requisito sai
  tracejado e que dois caminhos do mesmo cartão saem em alturas diferentes. É
  a checagem que teria pegado o primeiro bug sozinha.
- Aviso, só em telas de toque, de que o modo lista mostra os requisitos
  escritos: no celular ele lê melhor que o mapa, e lá o hover não existe.

## [2.0.0-alpha.6] — 2026-08-21

**Fase 4 da migração: o mapa da grade dentro do site.** Por ora só
Engenharia Civil; os outros cursos entram depois da Fase 5 e não pedem código
novo, só mais um arquivo.

### Adicionado

- Collection `grade`, com **o grafo validado no build**. Um pré-requisito
  apontando para código inexistente era, antes, uma seta que simplesmente não
  aparecia — sem erro, sem aviso. Agora para o build e diz qual disciplina
  aponta para o quê. Também pega disciplina que é requisito de si mesma.
- Rota `/grade/civil`: as 65 disciplinas em 10 colunas de período, com
  roteamento das setas em ângulo reto (cada uma na sua pista, como no mapa do
  PPC), modo lista para telas estreitas, marcar concluída, destaque da cadeia
  no hover, zoom e exportação em PDF.
- Campo `cadeira` na grade: **a ligação que o fluxograma solto não tinha.** O
  nó da disciplina abre a página dela aqui no site quando ela existe — hoje
  MAT20, MAT21 e FIS12.
- `scripts/extrair-grade.mjs`, para não transcrever 65 disciplinas e 61
  arestas à mão. Emite o cabeçalho de autoria, então sobrevive a uma
  reextração quando o PPC mudar.
- 18 casos em `npm test` cobrindo as regras da matriz (pré, co-requisito,
  regra de CH do estágio, cadeia). Errar o "pode cursar" é pior que não ter o
  mapa, porque o aluno confia na resposta.
- Navegação entre **Cadeiras** e **Grade** no topo, com a seção atual marcada.

### Alterado

- **As libs de PDF viraram import dinâmico.** No arquivo solto, html-to-image
  e jsPDF vinham embutidas: 400 dos 416 KB. Agora a página do mapa carrega
  **9,9 KB** de JavaScript, e os 391 KB do jsPDF só chegam se alguém clicar
  em exportar.
- `style.zoom` virou `transform: scale()`. O Firefox só passou a suportar
  `zoom` recentemente; transform é o caminho previsível em todo navegador.
- Os dois modos (quadro e lista) renderizam todas as disciplinas, então
  trocar de modo não recarrega nada e a marcação vale nos dois.

## [2.0.0-alpha.5] — 2026-08-21

**Fase 3 da migração: ilhas de interatividade.** As ferramentas de estudo
voltaram — e o que estava por trás delas mudou de forma importante.

### Adicionado

- `src/ilhas/progresso.ts`: a memória de estudo, com **chave e formato
  idênticos aos do site 1.x** (`ra-progresso`, `{ s, t }` por id de questão).
  Quem já estuda pelo site antigo não perde as marcações na virada. É por isso
  que esta parte veio antes de qualquer interface.
- Marcar **acertei / errei / revisar** por questão. Marcar o mesmo status de
  novo desmarca, como antes; e marcar encerra a contagem do cronômetro.
- **Cronômetro por questão**, com o tempo preservado ao sair da página.
- **Filtro por status** com contadores, e **barra de progresso** empilhada: a
  proporção de acertadas, erradas e a revisar visível de relance.
- **Modo simulado**: sorteia N questões, esconde os gabaritos, roda cronômetro
  regressivo e calcula a nota na correção.
- `npm test`: 16 casos que travam a compatibilidade do formato de progresso.
  Rodam fora do navegador com `localStorage` simulado, transpilando o TS com
  esbuild — sem dependência de teste nova.

### Alterado

- **O simulado não refaz mais a lista.** No site 1.x ele buscava as questões
  sorteadas por `fetch` e trocava o `innerHTML`. Como agora as questões já
  vêm do build, ele apenas esconde o que não sorteou: nada de rede, nada de
  perder o que estava renderizado, e sair do simulado não recarrega a página.
- Durante o simulado, gabarito e passo a passo saem do DOM visível
  (`display:none`) em vez de ficarem apenas fechados — fechado, bastava um
  clique para espiar. A regra sai do `<body>`, então uma linha de CSS governa
  a página inteira.
- Um **único listener delegado** para toda a página, em vez de um conjunto por
  questão: a final de Eletromag tem 38.
- O visual dos botões de status é pintado a partir do `aria-pressed`, não de
  uma classe paralela: um estado só, não um para os olhos e outro para o
  leitor de tela.

### Corrigido

- Marcar numa aba não atualizava outra aba aberta na mesma prova. O módulo
  ouve o evento `storage`, então as abas ficam em sincronia.
- Cronômetro rodando perdia o tempo ao sair. Agora salva em `beforeunload` e
  também em `visibilitychange`, porque no celular trocar de app muitas vezes
  não dispara o primeiro.
- `import { z } from "astro:content"` está depreciado e sai no Astro 7
  (8 avisos no `astro check`). Passou a vir de `astro/zod`.

## [2.0.0-alpha.4] — 2026-08-21

Primeira ferramenta de estudo de volta, antecipada da Fase 3 porque é
independente do resto: não depende de `localStorage`, progresso nem simulado.

### Adicionado

- **Copiar o link da questão** ao clicar no número, como no site 1.x, com
  confirmação visível ("Link copiado") anunciada também por `aria-live`. Um
  único listener delegado: o script é empacotado uma vez, não 38 vezes numa
  página de 38 questões.
- A questão pisca ao copiar, e quem chega por deep-link a vê destacada via
  `:target` — sem JavaScript nenhum. Ambos respeitam `prefers-reduced-motion`.

### Corrigido

- Copiar o link falhava **silenciosamente** fora de contexto seguro. O
  `navigator.clipboard` só existe em HTTPS ou localhost; testando pela rede
  local em `http://192.168.x.x` o clique não copiava e não avisava — problema
  que o site 1.x também tinha. Agora há três níveis: `navigator.clipboard`,
  `textarea` + `execCommand`, e por último deixar o link na barra de endereço,
  dizendo isso ao usuário.
- `devToolbar` do Astro desligada: só aparecia no `dev`, mas cobria o canto do
  rodapé.

## [2.0.0-alpha.3] — 2026-08-20

**Fase 2 da migração: conteúdo tipado.** As 147 questões e a teoria das 3
cadeiras saíram de HTML escrito à mão para **MDX validado por schema**. O que
antes era convenção combinada em comentário virou contrato verificado no build.

### Adicionado

- `src/content.config.ts` com três collections (`cadeiras`, `teoria`,
  `questoes`) e schemas em zod. Erros que antes passavam calados agora param o
  build: questão sem procedência, tema fora do mapa da teoria, prova fora de
  `{1ee, 2ee, final}`.
- **Uma rota por avaliação** — `/cadeiras/<id>/<prova>`. No site 1.x os chips
  eram filtro em JavaScript, sem endereço; agora dá para compartilhar e
  favoritar "as questões do 2º EE de Cálculo 3". Os contadores continuam nos
  chips.
- Página de conteúdo por cadeira, com sumário gerado do frontmatter — no site
  1.x o sumário era HTML à mão, ao lado das seções: duas listas para manter em
  sincronia.
- Componentes de teoria: `Topico`, `Formula` (fórmula nomeada, 107 no total),
  `FigPar`, e o tipo `dica` na `Caixa`.
- `scripts/converter-questao.mjs` e `scripts/converter-teoria.mjs`: conversores
  HTML → MDX. Validados comparando a saída com 16 questões convertidas à mão.
- `scripts/verificar-conteudo.mjs` (`npm run verificar`): confere o que o
  schema não alcança — se os 147 links de "Ver material" caem numa seção que
  existe, se o sumário aponta para seção existente, se sobrou LaTeX cru e se o
  KaTeX falhou em alguma fórmula. Sai com código 1, então serve de passo de CI.
- Home montada da collection, no lugar do `js/home.js` que remontava os
  cartões no navegador a cada visita.

### Alterado

- **Etiquetas padronizadas.** O rótulo da avaliação saiu dos dados: agora é
  derivado da pasta, por uma constante única — não há como digitar "1ª
  Avaliação" num arquivo e "1º EE" noutro. As 26 variantes que existiam viraram
  6 padrões de procedência (`2023.2`, `2024.1 · 2ª chamada`, `Banco`,
  `Banco · 2026.1`, `Revisão · Prof. César`, `Baseada em 2024.1`).
- Numeração das seções da teoria padronizada em dois dígitos. `calculo3` e
  `eletromag` usavam `<span class="num">01</span>`; `eqdiferenciais` usava `1.`
  embutido no título.
- `\text{sen}` virou `\operatorname{sen}` (33 ocorrências): é nome de função,
  não texto, e o `\operatorname` dá o espaçamento correto.

### Corrigido

- **67 fórmulas que não renderizavam.** O HTML do site 1.x escrevia `&gt;` e
  `&lt;` dentro da matemática, e o KaTeX não decodifica entidade HTML.
  Convertidos para `\gt` e `\lt` — de propósito, não para `>` e `<`: numa
  fonte MDX, `r<a` seria lido como abertura de tag JSX.
- Chave literal na prosa (`bloco {R_2 em série}`) era lida como expressão
  JavaScript pelo MDX e derrubava o build. Agora é escapada, protegendo o que
  legitimamente usa chave (matemática, comentário JSX, tags).
- Comentários HTML dentro dos SVGs (265 em 65 questões) convertidos para
  `{/* */}`: `<!-- -->` é inválido em JSX.
- Indentação de 4 espaços herdada do HTML virava **bloco de código** em
  Markdown. As figuras são reindentadas em 2 espaços.
- LaTeX em rótulo de fórmula e em nome de tema aparecia literal na tela, porque
  ali o texto vira atributo e não passa pelo KaTeX. Traduzido para Unicode
  (`Δ`, `λ`, `x₀`, `x⁹`, `μ`), com aviso no console para o que não estiver na
  tabela.
- Token `--warn` (e `--warn-soft`) faltava no sistema visual — **187 usos** nas
  figuras. Adicionado como cor de destaque de diagrama, separado do `--rev`,
  que é estado de questão.
- `--card` e `--card-2`, nomes do site 1.x, convertidos para `--surface` e
  `--surface-2`.
- `<b>` e `<i>` (54 ocorrências) não eram convertidos e sobravam como JSX cru.
- Barra de ferramentas falsa no cartão de questão: os botões "Gabarito" e
  "Passo a passo" duplicavam os `<details>` reais e não faziam nada. Removida —
  as ferramentas de verdade chegam na Fase 3. O número da questão voltou a ser
  link para a própria âncora, sem depender de JavaScript.

### Notas

O conversor foi validado comparando sua saída com 16 questões que eu havia
convertido à mão: as únicas divergências eram melhorias editoriais minhas, não
erros dele. Também há 6 questões cuja procedência é de uma avaliação diferente
da pasta onde moram — isso é correto, não erro: a pasta diz **que unidade a
questão treina**, a procedência diz **de onde ela veio**. A etiqueta ganhou
`title="Procedência"` para não ficar ambíguo.

## [2.0.0-alpha.2] — 2026-08-20

**Fase 1 da migração: identidade visual.** O sistema de design do Nabla, com o
conceito de **uma identidade e dois materiais** — papel milimetrado no claro,
planta de engenharia no escuro. O escuro não é o claro invertido: planta de
verdade é traço claro sobre azul, e é isso que ele imita.

### Adicionado

- `src/styles/tokens.css` — paleta, escala tipográfica, espaçamento, raios e
  sombras, nos três estados de tema (claro; escuro por preferência do sistema;
  escuro por escolha explícita). Nenhuma cor é declarada apenas dentro de
  `@media` ou `[data-theme]`, para que os três estados sempre resolvam.
- **Dois acentos com papéis fixos:** azul de prancha para identidade (marca,
  rótulo de seção, link, "tem questões") e laranja-sinal só para ação e atenção
  (botão principal, "pode cursar"). Cores de estado (acertei/errei/revisar) ficam
  **fora** da paleta de marca, de propósito.
- A grade do papel em CSS puro — quatro gradientes empilhados, sem imagem:
  escala em qualquer tela e muda de cor junto com o tema.
- Componentes: `Marca`, `Regua` (régua de cota), `Caixa` (símbolos / exemplo /
  macete), `Etiqueta`, `Questao`, `NoGrade` e `BotaoTema`.
- Alternador de tema com três estados (automático → claro → escuro), com o tema
  aplicado inline no `<head>` antes da primeira pintura, para a página não piscar.
- Vitrine do sistema em `/`, com conteúdo real das cadeiras.
- Atalho `npm run dev:rede`, que expõe o servidor de desenvolvimento na rede
  local para testar em outros aparelhos.
- `public/_headers` com `Content-Type` e política de cache. Os assets em
  `/_astro/` têm hash no nome, então podem ser `immutable` — isso substitui o
  `?v=N` manual que o site 1.x precisava.

### Alterado

- **Fontes auto-hospedadas** (`@fontsource`) em vez de Google Fonts. O
  `humans.txt` declara "sem rastreadores", e a folha do Google entregaria o IP de
  cada visitante a um terceiro. Verificado: o HTML e o CSS gerados não têm
  nenhuma URL externa. De quebra, funciona offline.
- `humans.txt`: seção de tecnologia reescrita no formato da convenção
  (padrões, linguagem, componentes, tipografia), sem linguagem subjetiva — o
  tom pessoal fica restrito à dedicatória.

### Corrigido

- **Contraste de texto.** A grade fina de 8&nbsp;px passava atrás das letras e
  comia o contraste percebido. O texto corrido subiu de 5,38:1 para 7,75:1 no
  claro e de 7,35:1 para 9,48:1 no escuro, e a grade fina foi atenuada (a forte,
  de 48&nbsp;px, ficou intacta para não perder a assinatura). Ao medir,
  apareceram **duas reprovações de WCAG AA** que passaram batido: rótulos e
  legendas a 2,75:1 no claro (agora 5,03) e 4,12:1 no escuro (agora 5,93), e o
  laranja de ação a 4,00:1 (agora 4,89). Nenhum par reprova mais.
- **Acentos do `humans.txt` quebrados no navegador.** O arquivo sempre esteve em
  UTF-8; o servidor mandava `Content-Type: text/plain` sem `charset`, e o
  navegador caía num encoding legado (`ção` virava `Ã§Ã£o`). Resolvido em duas
  camadas: BOM UTF-8 no arquivo, que funciona em qualquer host — inclusive no
  GitHub Pages, que não permite configurar cabeçalho — e a declaração explícita
  de `charset` no `_headers`, lido pelo Cloudflare Pages.
- Erro de tipo em `Caixa.astro`: indexação de objeto sem tipo declarado.

## [2.0.0-alpha.1] — 2026-08-20

**Fase 0 da migração: fundação.** O site 1.x segue no ar e **intacto** — nenhum
arquivo dele foi alterado ou removido. O projeto Astro nasce ao lado.

### Adicionado

- Projeto **Astro 7 + TypeScript** em modo `strict`, com atalho `~/` para `src/`.
- Integração **MDX**, formato em que teoria e questões vão viver.
- **KaTeX renderizando no build** (`remark-math` + `rehype-katex`), no lugar do
  MathJax em runtime: o HTML já sai com a fórmula pronta.
- Casca mínima (`src/layouts/Base.astro`) e CSS base — provisórios, apenas para a
  fundação ser legível. A identidade visual entra na Fase 1.
- Página `/teste-formulas`: verificação do KaTeX com LaTeX real copiado das
  questões que já existem, para expor incompatibilidades antes da Fase 2.
- Alvo de publicação alternável por variável de ambiente: raiz no Cloudflare Pages
  (padrão) ou subpasta no GitHub Pages (`npm run build:ghpages`).
- `scripts/cabecalho.mjs`: gera e insere o cabeçalho de autoria no topo de cada
  arquivo, escolhendo a sintaxe de comentário pela extensão. Idempotente, com modo
  `--check` para verificação.
- **`LICENSE` proprietária** e `THIRD-PARTY.md` com os avisos de copyright das
  dependências MIT.
- `public/humans.txt` ([convenção humanstxt.org](https://humanstxt.org)), com
  autoria e uma dedicatória; alcançável por `<link rel="author">`.

### Alterado

- Nome do projeto: **Responde Aí → Nabla**. O anterior colidia com a marca de uma
  plataforma de exatas conhecida — risco evitável num projeto que será divulgado.
- Escopo declarado: **guia do aluno da POLI/UPE** (teoria, questões e mapa da
  grade), não apenas banco de questões.
- Licenciamento: o fluxograma da grade circulava sob GNU GPL v2. Como o autor é
  titular único, a obra foi relicenciada nos termos proprietários do `LICENSE`.

### Corrigido

- Uso da API depreciada `markdown.remarkPlugins` / `markdown.rehypePlugins`. No
  Astro 7 o processador padrão passou a ser o Sätteri, que não tem pipeline
  remark/rehype; agora o pipeline é pedido explicitamente via
  `markdown.processor: unified({ ... })` de `@astrojs/markdown-remark`.

### Notas de migração

Dois achados do teste de fórmulas, ambos **silenciosos** — não quebram o build — e
que o conversor da Fase 2 tem de tratar:

1. **Fórmula em linha:** o site 1.x usa `\( ... \)`, que o `remark-math` ignora.
   Precisa virar `$ ... $`.
2. **Fórmula de destaque:** `$$…$$` na mesma linha do conteúdo renderiza **em
   linha**, não em destaque — e o site 1.x escreve *todas* as fórmulas de destaque
   assim. A cerca `$$` tem de ficar sozinha na linha. Em fórmula de várias linhas o
   efeito é pior: o `$$` de abertura engole o texto seguinte e o KaTeX devolve
   `ParseError: Can't use function '$' in math mode`.

Por isso a verificação da Fase 2 deve **contar `katex-display`** no HTML gerado, e
não apenas procurar mensagens de erro.

### Pendente de decisão

- Host definitivo (Cloudflare Pages recomendado) e domínio.
- Aposentadoria dos arquivos do site 1.x — acontece na Fase 5, não antes.

## [1.0.0] — 2026-07-13

O site **Responde Aí** como esteve no ar: estático, sem build, publicado no GitHub
Pages. Tag retroativa — esta versão foi construída em 25 commits entre 6 e 13 de
julho de 2026, antes da adoção de changelog.

### Conteúdo

- **3 cadeiras**, com teoria completa na ordem da ementa oficial: Cálculo
  Diferencial e Integral Vetorial (Cálculo 3), Equações Diferenciais (Cálculo 4) e
  Fundamentos do Eletromagnetismo.
- **146 questões** de provas reais e listas (1º EE, 2º EE e Final), com gabarito e
  resolução passo a passo, mais figuras em SVG onde a geometria ajuda.
- Convenção didática em toda a teoria: "A ideia" em linguagem simples, caixa "O que
  é cada símbolo" por fórmula e "Exemplo rápido" resolvido com números.

### Funcionalidades

- Template único de cadeira (`curso.html?curso=<id>`) alimentado por dois registros
  centrais: `js/cursos.js` e `questoes/manifest.js`.
- Ferramentas de estudo: marcação Acertei/Errei/Revisar em `localStorage`, filtro
  por status, estatísticas de progresso, cronômetro por questão e **modo simulado**
  com sorteio, tempo regressivo e nota.
- Ligação **teoria ↔ questões** nos dois sentidos: "Ver material" em cada questão e
  "Praticar este assunto" em cada seção da teoria.
- Link direto por questão, contadores nos chips de prova e status, botão de voltar
  ao topo, tema claro/escuro.
- Fórmulas em MathJax (tex-svg) e cache-busting manual por `?v=N` nos assets.

[2.18.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.18.0
[2.17.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.17.0
[2.16.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.16.0
[2.15.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.15.0
[2.14.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.14.0
[2.13.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.13.0
[2.12.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.12.0
[2.11.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.11.0
[2.10.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.10.0
[2.9.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.9.0
[2.8.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.8.0
[2.7.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.7.0
[2.6.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.6.0
[2.5.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.5.0
[2.4.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.4.0
[2.3.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.3.0
[2.2.1]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.2.1
[2.2.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.2.0
[2.1.1]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.1.1
[2.1.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.1.0
[2.0.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0
[2.0.0-alpha.7]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.7
[2.0.0-alpha.6]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.6
[2.0.0-alpha.5]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.5
[2.0.0-alpha.4]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.4
[2.0.0-alpha.3]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.3
[2.0.0-alpha.2]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.2
[2.0.0-alpha.1]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v2.0.0-alpha.1
[1.0.0]: https://github.com/ArthurrAzeved0/nabla/releases/tag/v1.0.0
