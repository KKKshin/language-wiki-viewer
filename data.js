window.WIKI_DATA = (() => {
const PIE={
 id:'pie',group:'de-en',sources:[],relatedTrees:[],name:'印欧祖語 *pleu- とゲルマン語派',title:'印欧語派：*pleu-「流れる・泳ぐ」',subtitle:'再建形と語派ごとの対応。破線は高地ドイツ語子音推移の経路。',
 stages:['印欧祖語','PIE 派生形','ゲルマン祖語','古英語・古高ドイツ語','中英語・中高ドイツ語','現代語'],
 branches:[['all','すべてのブランチ'],['flow','*plōw- → flow'],['d-extension','*pleud- / *plud- → fleet・fließen'],['float','*plud- → float'],['flood','*plōw-tu-? → flood・Flut'],['high-german','高地ドイツ語子音推移']],
 notes:'語源資料は再建表記に揺れがあります。*plōw-tu- は指定された作業形として表示し、辞書で一般的な「*pleu- の接尾辞付き形」と区別します。',
 references:[['UT Austin Indo-European Lexicon: *pleu-','https://lrc.la.utexas.edu/lex/master/1536'],['Etymonline: flow','https://www.etymonline.com/word/flow'],['Etymonline: float','https://www.etymonline.com/word/float'],['Etymonline: flood','https://www.etymonline.com/word/flood'],['University of Göttingen: sound changes','https://langeslag.uni-goettingen.de/ling18/handouts/08_Summary.of.Sound.Changes.pdf']],
 nodes:[
  {id:'pleu',label:'PIE *pleu- / *plew-',stage:0,y:345,branch:'root',description:'「流れる・泳ぐ」など。*plew- は依頼にあった表記異形。諸語に見られる反射形から再建される語根。',rules:['PIE の語根形。'],cognates:['Greek πλέω (pléō)「航行する・泳ぐ」','Latin pluere「雨が降る」']},
  {id:'plow',label:'PIE *plōw-',stage:1,y:120,branch:'flow',description:'*pleu- の長母音 o 階梯とされる派生形。再建の詳しい分析には資料差があります。',rules:['*pleu- の長母音階梯（語源辞典の分析）。'],cognates:['*plōw- → PGmc *flōaną → flow','flow ↔ Dutch vloeien']},
  {id:'pleud',label:'PIE *pleud- / *plud-',stage:1,y:310,branch:'d-extension',description:'*pleu- に歯音要素が付いた拡張形として提示される。*pleud- と *plud- など表記・母音階梯に異形があります。',rules:['PIE *p → PGmc *f（グリムの法則）。','PIE *d → PGmc *t（グリムの法則）。'],cognates:['fleet ↔ fließen（PGmc *fleutaną 系）','float は同じ語根の拡張形として比較']},
  {id:'plowtu',label:'PIE *plōw-tu-?',stage:1,y:550,branch:'flood',description:'依頼で指定された作業形。資料によっては *pleu- の接尾辞付き形とだけ記し、この完全な形を採らないため疑問符付きで表示。',rules:['語根 *pleu- に名詞形成要素が付く分析。形の詳細は要照合。'],cognates:['flood ↔ German Flut']},
  {id:'pgflow',label:'PGmc *flōaną',stage:2,y:120,branch:'flow',description:'ゲルマン祖語の「流れる」。PIE *p がゲルマン祖語で *f になった形。',rules:['PIE *p → PGmc *f（グリムの法則）。'],cognates:['Old English flōwan → flow','German fließen は別の拡張枝と関連']},
  {id:'pgfleet',label:'PGmc *fleutaną',stage:2,y:300,branch:'d-extension',description:'「浮く・流れる」。英語 fleet とドイツ語 fließen の古い対応形を含む枝。',rules:['PIE *p → PGmc *f（グリムの法則）。','PIE *d → PGmc *t（グリムの法則）。'],cognates:['Old English fleotan → fleet','Old High German fliozan → fließen']},
  {id:'pgfloat',label:'PGmc *flotaną',stage:2,y:405,branch:'float',description:'「浮く」。Etymonline はこれを PIE *plud-（*pleu- の拡張形）に結び付ける。',rules:['PIE *p → PGmc *f（グリムの法則）。','PIE *d → PGmc *t（グリムの法則）。'],cognates:['Old English flotian → float','Old Norse flota は比較形']},
  {id:'pgflood',label:'PGmc *flōduz',stage:2,y:555,branch:'flood',description:'「流れる水・洪水」。English flood と German Flut の共通ゲルマン祖語形。PIE *pleu- の接尾辞付き形とされます。',rules:['PIE *p → PGmc *f（グリムの法則）。','PGmc *d → OHG *t（高地ドイツ語子音推移）。'],cognates:['Old English flōd → flood','Old High German fluot → Flut']},
  {id:'oe-flow',label:'OE flōwan',stage:3,y:120,branch:'flow',description:'古英語の動詞「流れる」。',rules:['PGmc *flōaną → OE flōwan。'],cognates:['flow ↔ Dutch vloeien']},
  {id:'oe-fleet',label:'OE fleotan',stage:3,y:270,branch:'d-extension',description:'古英語「浮く・流れる」。現代英語 fleet の語源。',rules:['PGmc *fleutaną → OE fleotan。'],cognates:['fleet ↔ German fließen（同系の古い形）']},
  {id:'ohg-fliozan',label:'OHG fliozan',stage:3,y:350,branch:'d-extension',description:'古高ドイツ語「流れる」。PGmc *t は高地ドイツ語子音推移で OHG z（/ts/）に対応。',rules:['PGmc *t → OHG z（高地ドイツ語子音推移）。'],cognates:['fleet ↔ fließen','water ↔ Wasser','eat ↔ essen'],highGerman:true},
  {id:'oe-float',label:'OE flotian',stage:3,y:425,branch:'float',description:'古英語「浮く」。',rules:['PGmc *flotaną → OE flotian。'],cognates:['float ↔ Old Norse flota']},
  {id:'oe-flood',label:'OE flōd',stage:3,y:555,branch:'flood',description:'古英語名詞。英語 flood はこの語形を継承。',rules:['PGmc *flōduz → OE flōd。'],cognates:['flood ↔ German Flut']},
  {id:'ohg-fluot',label:'OHG fluot',stage:3,y:635,branch:'flood',description:'古高ドイツ語の対応形。PGmc *d が高地ドイツ語子音推移で OHG t になった例。',rules:['PGmc *d → OHG t（高地ドイツ語子音推移）。'],cognates:['flood ↔ Flut','day ↔ Tag','do ↔ tun'],highGerman:true},
  {id:'me-flow',label:'ME flowen',stage:4,y:120,branch:'flow',description:'中英語の継承形。',rules:['OE flōwan → ME flowen。'],cognates:['flow ↔ Dutch vloeien']},
  {id:'mhg-vliezen',label:'MHG vlieȥen',stage:4,y:350,branch:'d-extension',description:'中高ドイツ語の形。OHG の z 系表記を継承。',rules:['OHG fliozan → MHG vlieȥen。'],cognates:['fleet ↔ fließen'],highGerman:true},
  {id:'modern-flow',label:'English flow',stage:5,y:120,branch:'flow',description:'古英語 flōwan に由来する現代英語の動詞。',rules:['PIE *p → PGmc *f（グリムの法則）。','*plōw- → PGmc *flōaną → OE flōwan → flow。'],cognates:['flow ↔ Dutch vloeien']},
  {id:'modern-fleet',label:'English fleet',stage:5,y:260,branch:'d-extension',description:'「浮く・流れる」から「速く動く・船団」などに意味が展開した語。',rules:['PIE *p → PGmc *f（グリムの法則）。','PIE *d → PGmc *t（グリムの法則）。'],cognates:['fleet ↔ German fließen（関連語）']},
  {id:'modern-float',label:'English float',stage:5,y:425,branch:'float',description:'PGmc *flotaną と古英語 flotian に続く語。',rules:['PIE *p → PGmc *f（グリムの法則）。','PIE *d → PGmc *t（グリムの法則）。'],cognates:['float ↔ Old Norse flota']},
  {id:'modern-flood',label:'English flood',stage:5,y:530,branch:'flood',description:'OE flōd を継承する名詞。German Flut とゲルマン祖語形を共有。',rules:['PIE *pleu- の接尾辞付き形 → PGmc *flōduz → OE flōd。'],cognates:['flood ↔ German Flut']},
  {id:'modern-flies',label:'German fließen',stage:5,y:330,branch:'d-extension',description:'OHG fliozan、MHG vlieȥen に続く。現代綴り ß は長母音・二重母音の後。',rules:['PGmc *t → OHG z（/ts/）→ 後代の /s/。','現代綴りは fließen（ß）。'],cognates:['fleet ↔ fließen','water ↔ Wasser','eat ↔ essen'],highGerman:true},
  {id:'modern-fluss',label:'German Fluss',stage:5,y:400,branch:'d-extension',description:'fließen と同じ語根の名詞。短母音の後なので ss で綴る。',rules:['PGmc *t → OHG z 系の反映 → 現代語 ss。','ß/ss の違いは現代正書法で母音の長短に対応。'],cognates:['fleet ↔ Fluss（関連語）','fließen ↔ Fluss'],highGerman:true},
  {id:'modern-flut',label:'German Flut',stage:5,y:635,branch:'flood',description:'OHG fluot に続く。PGmc *d が高地ドイツ語子音推移で t になった語。',rules:['PGmc *d → OHG t（高地ドイツ語子音推移）。'],cognates:['flood ↔ Flut','day ↔ Tag','do ↔ tun'],highGerman:true}
 ],
 edges:[
  ['pleu','plow','長母音階梯','flow'],['pleu','pleud','歯音拡張形','d-extension'],['pleu','plowtu','接尾辞付き形（再建に揺れ）','flood'],
  ['plow','pgflow','*p → *f','flow'],['pleud','pgfleet','*p → *f; *d → *t','d-extension'],['pleud','pgfloat','*p → *f; *d → *t','float'],['plowtu','pgflood','接尾辞形（分析差あり）','flood'],
  ['pgflow','oe-flow','継承','flow'],['oe-flow','me-flow','継承','flow'],['me-flow','modern-flow','継承','flow'],
  ['pgfleet','oe-fleet','継承','d-extension'],['oe-fleet','modern-fleet','継承','d-extension'],['pgfleet','ohg-fliozan','*t → OHG z /ts/','d-extension',true],['ohg-fliozan','mhg-vliezen','OHG z 系を継承','d-extension',true],['mhg-vliezen','modern-flies','/ts/ → /s/; 現代綴り ß','d-extension',true],['ohg-fliozan','modern-fluss','名詞化・同語根; ss','d-extension',true],
  ['pgfloat','oe-float','継承','float'],['oe-float','modern-float','継承','float'],
  ['pgflood','oe-flood','英語側: d を保持','flood'],['oe-flood','modern-flood','継承','flood'],['pgflood','ohg-fluot','*d → OHG t','flood',true],['ohg-fluot','modern-flut','継承','flood',true]
 ].map(e=>({from:e[0],to:e[1],label:e[2],branch:e[3],highlight:!!e[4]}))
};
const HANZI={
 id:'hanzi',group:'kanji',sources:['raw/articles/【矢作詩子さん】「詩子先生の漢字教室」(7) ｜ 漢字をきわめ、教える力へ 漢字教育士資格認定WEB講座 (2026_12_29 0：15：37).html','raw/articles/【矢作詩子さん】「詩子先生の漢字教室」(7) ｜ 漢字をきわめ、教える力へ 漢字教育士資格認定WEB講座 (2026_12_29 0：15：37).txt','raw/articles/【難読】“がいろう”ってなに？ 「外郎」の正しい読み方｜「マイナビウーマン」 (2026_12_28 23：54：45).html','raw/articles/【難読】“がいろう”ってなに？ 「外郎」の正しい読み方｜「マイナビウーマン」 (2026_12_28 23：54：45).txt','raw/images/ういろう.jpg','raw/images/ういろう.txt'],relatedTrees:[{id:'sino-korean-lyrics',label:'韓国語の漢字語：점점・기억・욕심・자유',reason:'日本語・韓国語・台湾華語の漢字音を並べ、各言語の音分類と語義差を比較する共通構成。'},{id:'bigbang-loser-sino-words',label:'BIGBANG「LOSER」の漢字語比較',reason:'韓国漢字音と日本語・台湾華語の字音を対照する漢字語圏の比較。語源や個別の音韻変化が同一という意味ではない。'}],name:'漢字「外」：日本語・韓国語・台湾華語',title:'漢字「外」：字源から各言語の字音へ',subtitle:'音の系統分類を分けて表示。矢印は比較上の分岐で、一直線の音変化を意味しません。',
 stages:['字源・上古音','中古中国語','日本語の受容音','韓国語・台湾華語'],
 branches:[['all','すべてのブランチ'],['goon','日本語・呉音'],['kanon','日本語・漢音'],['toon','日本語・唐音（宋音）'],['korean','韓国漢字音'],['taiwan','台湾華語・現代標準音']],
 notes:'外の中古音再構形は Baxter 表記 *ŋwajH を参考値として表示。上古音はこのビューアでは未確認。字音枝は比較図であり、すべてが同一時点に同じ形で借用されたという主張ではありません。',
 references:[['矢作詩子「詩子先生の漢字教室」','https://kanjikyoikushi.jp/column/column_20150311_yahagi.html'],['台湾教育部《國語小字典》','https://dict.mini.moe.edu.tw/SearchIndex/word_detail?breadcrumbs=Search_%E5%A4%96_one&dictSearchField=%E5%A4%96&wordID=D0000953'],['台湾教育部《異體字字典》','https://dict.variants.moe.edu.tw/dictView.jsp?ID=-9058&la=0'],['国立国語院 韓国語基礎辞典「외국」','https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=68121&nation=eng']],
 nodes:[
  {id:'wai-graph',label:'漢字「外」\n字源: 説文「遠也」',stage:0,y:350,branch:'root',description:'台湾教育部《異體字字典》は「外」を夕部に置き、《説文解字》の「遠也」と夕に卜する解釈を紹介。字形分類を象形・会意・形声のどれかに断定しない。上古音再構形は未確認。',rules:['字源解釈: 《説文解字》「遠也」（台湾教育部字典の引用）。','上古中国語再構音: このデータセットでは未確認。'],cognates:['外國（日本語 がいこく / 韓国語 외국 / 台湾華語 wàiguó）']},
  {id:'mc-wai',label:'中古中国語 外\n*ŋwajH',stage:1,y:350,branch:'common',description:'Baxter 系の再構表記を参考値として表示。各受容音の唯一の直接祖形と断定せず、漢字音比較の基準ノードとして置く。',rules:['中古中国語再構形（参考表記）: *ŋwajH。','上古音との詳細な対応は本ビューアのデータで未確認。'],cognates:['外科（呉音）・外国（漢音）・外郎（唐音）','외국（韓国漢字音）・wàiguó（台湾華語）']},
  {id:'goon',label:'日本語【呉音】\nゲ',stage:2,y:155,branch:'goon',description:'日本漢字音の呉音。「外科（げか）」の外。',rules:['【呉音】ゲ。中古中国語からの受容層に分類される伝統的漢字音。'],cognates:['外科（げか）']},
  {id:'kanon',label:'日本語【漢音】\nガイ',stage:2,y:350,branch:'kanon',description:'日本漢字音の漢音。「外国（がいこく）」「外部（がいぶ）」の外。',rules:['【漢音】ガイ。唐代長安系の読みとして整理される日本漢字音層。'],cognates:['外国（がいこく）','外部（がいぶ）']},
  {id:'toon',label:'日本語【唐音（宋音）】\nウイ',stage:2,y:545,branch:'toon',description:'日本漢字音の唐音（宋音）。「外郎（ういろう）」の外。記事は宋・元・明・清期の南方音を含む分類として説明。',rules:['【唐音（宋音）】ウイ。「外郎（ういろう）」。','「唐音」は唐代だけに限定される名称ではない。'],cognates:['外郎（ういろう）']},
  {id:'korean-wai',label:'韓国語【韓国漢字音】\n외 / [웨]',stage:3,y:255,branch:'korean',description:'「外」の韓国漢字音は 외。語「외국（外國）」では辞書に [외국] と [웨국] の発音が示される。',rules:['【韓国漢字音】외。中古中国語との規則的対応は一般研究で扱われるが、このノードでは個別の層を確定しない。'],cognates:['외국（外国）','외부（外部）']},
  {id:'taiwan-wai',label:'台湾華語【現代標準音】\nwài / ㄨㄞˋ',stage:3,y:465,branch:'taiwan',description:'台湾教育部辞典の「外」の現代標準音。語例は外國 wàiguó（ㄨㄞˋ ㄍㄨㄛˊ）。この項目では文白異読を確認していない。',rules:['【台湾華語音（現代標準音）】wài / ㄨㄞˋ。','文白異読: このデータセットでは未確認。'],cognates:['外國 wàiguó（ㄨㄞˋ ㄍㄨㄛˊ）','外來語 wàiláiyǔ（ㄨㄞˋ ㄌㄞˊ ㄩˇ）']}
 ],
 edges:[
  {from:'wai-graph',to:'mc-wai',label:'中古音の再構（参考）',branch:'common'},
  {from:'mc-wai',to:'goon',label:'日本漢字音・呉音',branch:'goon'},
  {from:'mc-wai',to:'kanon',label:'日本漢字音・漢音',branch:'kanon'},
  {from:'mc-wai',to:'toon',label:'日本漢字音・唐音',branch:'toon'},
  {from:'mc-wai',to:'korean-wai',label:'韓国漢字音との対応',branch:'korean'},
  {from:'mc-wai',to:'taiwan-wai',label:'現代標準音までの歴史的推移',branch:'taiwan'}
 ]
};
const SINO_KOREAN={
 id:'sino-korean-lyrics',group:'kanji',sources:[],relatedTrees:[{id:'hanzi',label:'漢字「外」：日本語・韓国語・台湾華語',reason:'日本語・韓国語・台湾華語の漢字音を並べ、各言語の音分類と語義差を比較する共通構成。'}],name:'韓国語の漢字語：점점・기억・욕심・자유',title:'歌詞に見つかった漢字語：韓国語・日本語・台湾華語',subtitle:'同じ漢字を共有する語の比較。発音の枝は各言語の現代音で、語源上の直接借用経路を示すものではありません。',
 stages:['漢字・構成','中古中国語の比較','韓国漢字音','日本語の音','台湾華語音'],
 branches:[['all','すべてのブランチ'],['jeomjeom','점점・漸漸'],['gieok','기억・記憶'],['yoksim','욕심・欲心'],['jayu','자유・自由']],
 notes:'歌詞本文は保存・表示せず、抽出した語彙だけを比較しています。中古中国語の語ごとの再構音、漢字の字源分類、日本語の個別字音層はこの初期データでは未確認。各枝は対応する表記・語の比較であり、韓国語が台湾華語や日本語から直接借用したという意味ではありません。',
 references:[['Genius: HENRY LAU – Trap Lyrics','https://genius.com/Henry-lau-trap-lyrics'],['韓国国立国語院「욕심」','https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=67868'],['台湾教育部「漸漸」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=93692&la=0&powerMode=0'],['台湾教育部「記憶」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=88700&la=0&powerMode=0'],['台湾教育部「自由」','https://dict.concised.moe.edu.tw/dictView.jsp?ID=36920&la=0&powerMode=0'],['台湾教育部「慾」異体字資料','https://dict.variants.moe.edu.tw/dictView.jsp?ID=22268&la=0'],['日本語「漸漸」','https://kotobank.jp/word/%E6%BC%B8%E6%BC%B8-550432'],['日本漢字「憶」','https://www.kanjipedia.jp/kanji/0000556600'],['日本語「欲心」','https://www.kanjipedia.jp/kotoba/0006996800']],
 nodes:[
  {id:'sj-root',label:'漸漸・점점',stage:0,y:90,branch:'jeomjeom',description:'漢字語「漸漸」。韓国語 점점 は「だんだん、次第に」。',rules:['漸＝「しだいに、ようやく」の意。字源・再構音は未確認。'],cognates:['日本語 漸漸（ぜんぜん。現代では文語的）','台湾華語 漸漸 jiànjiàn']},
  {id:'sj-mc',label:'漸漸（中古音比較）',stage:1,y:90,branch:'jeomjeom',description:'同じ漢字表記をもつ語の比較ノード。個別の中古中国語再構形は未確認。',rules:['中古中国語の再構形は未確認。'],cognates:['意味：徐々に・だんだん']},
  {id:'sj-ko',label:'韓国漢字音【韓国漢字音】\n점점 jeomjeom',stage:2,y:90,branch:'jeomjeom',description:'韓国語 점점。漢字ごとの音は 점（漸）＋ 점（漸）。',rules:['【韓国漢字音】점 + 점。中古中国語との個別対応は未確認。'],cognates:['「だんだん、次第に」']},
  {id:'sj-ja',label:'日本語【呉音】\nぜんぜん',stage:3,y:90,branch:'jeomjeom',description:'日本語の漸漸（ぜんぜん）。古風・文語的な用法。漸のゼンは呉音として辞書に記載される。',rules:['【呉音】漸＝ゼン。代表例：漸減・漸進・漸漸。'],cognates:['日常表現：だんだん・徐々に']},
  {id:'sj-tw',label:'台湾華語【現代標準音】\njiànjiàn / ㄐㄧㄢˋ ㄐㄧㄢˋ',stage:4,y:90,branch:'jeomjeom',description:'台湾華語の漸漸。ピンイン jiànjiàn、注音 ㄐㄧㄢˋ ㄐㄧㄢˋ。',rules:['【台湾華語音（現代標準音）】jiàn + jiàn。文白異読は未確認。'],cognates:['「次第に、だんだん」']},
  {id:'gy-root',label:'記憶・기억',stage:0,y:245,branch:'gieok',description:'漢字語「記憶」。韓国語 기억 は「記憶、覚えていること」。',rules:['記＝しるす・おぼえる、憶＝おぼえる。字源・再構音は未確認。'],cognates:['日本語 記憶（きおく）','台湾華語 記憶 jìyì']},
  {id:'gy-mc',label:'記憶（中古音比較）',stage:1,y:245,branch:'gieok',description:'同じ漢字表記をもつ語の比較ノード。個別の中古中国語再構形は未確認。',rules:['中古中国語の再構形は未確認。'],cognates:['記＋憶：二字とも意味要素を持つ語']},
  {id:'gy-ko',label:'韓国漢字音【韓国漢字音】\n기억 gieok',stage:2,y:245,branch:'gieok',description:'韓国語 기억。漢字ごとの音は 기（記）＋ 억（憶）。',rules:['【韓国漢字音】기 + 억。中古中国語との個別対応は未確認。'],cognates:['「記憶」']},
  {id:'gy-ja',label:'日本語【漢音＋呉音】\n記＝キ・憶＝オク',stage:3,y:245,branch:'gieok',description:'日本語 記憶（きおく）。記＝キは漢音、憶＝オクは呉音として辞書に記載される。',rules:['記【漢音】キ。代表例：記録・記憶。','憶【呉音】オク。代表例：記憶・追憶。'],cognates:['「覚えていること」']},
  {id:'gy-tw',label:'台湾華語【現代標準音】\njìyì / ㄐㄧˋ ㄧˋ',stage:4,y:245,branch:'gieok',description:'台湾華語 記憶。ピンイン jìyì、注音 ㄐㄧˋ ㄧˋ。',rules:['【台湾華語音（現代標準音）】jì + yì。'],cognates:['「記憶、記念」']},
  {id:'yo-root',label:'欲心・욕심',stage:0,y:400,branch:'yoksim',description:'韓国語 욕심。欲心／慾心と表記され、「欲、望み」、文脈により「欲張りな気持ち」。',rules:['欲＝のぞむ、心＝こころ。欲／慾は異体・通用関係に注意。字源・再構音は未確認。'],cognates:['日本語 欲心（よくしん。一般には欲望など）','台湾華語では欲望／慾望が自然']},
  {id:'yo-mc',label:'欲心（中古音比較）',stage:1,y:400,branch:'yoksim',description:'欲／慾＋心の表記比較。個別の中古中国語再構形は未確認。',rules:['中古中国語の再構形は未確認。'],cognates:['欲・慾は台湾教育部資料で通用・異体関係が示される']},
  {id:'yo-ko',label:'韓国漢字音【韓国漢字音】\n욕심 yoksim',stage:2,y:400,branch:'yoksim',description:'韓国語 욕심。韓国国立国語院辞典は欲心・慾心の表記を掲げる。',rules:['【韓国漢字音】욕（欲／慾） + 심（心）。'],cognates:['「欲、欲張りな気持ち」']},
  {id:'yo-ja',label:'日本語【漢音】\nよくしん',stage:3,y:400,branch:'yoksim',description:'日本語 欲心（よくしん）。現代の一般的な語彙では「欲望」などがよく使われる。',rules:['【漢音】欲＝ヨク、心＝シン。代表例：欲心・欲望。'],cognates:['韓国語と字面は対応するが使用頻度・語感に差']},
  {id:'yo-tw',label:'台湾華語【現代標準音】\nyùxīn / ㄩˋ ㄒㄧㄣ',stage:4,y:400,branch:'yoksim',description:'文字ごとの現代標準音は 欲／慾 yù + 心 xīn。台湾華語では欲望／慾望が自然な比較語。',rules:['【台湾華語音（現代標準音）】欲／慾 yù、心 xīn。'],cognates:['欲望／慾望 yùwàng（ㄩˋ ㄨㄤˋ）']},
  {id:'ja-root',label:'自由・자유',stage:0,y:555,branch:'jayu',description:'漢字語「自由」。韓国語 자유 は「自由」。',rules:['自＝みずから、由＝よる・理由。字源・再構音は未確認。'],cognates:['日本語 自由（じゆう）','台湾華語 自由 zìyóu']},
  {id:'ja-mc',label:'自由（中古音比較）',stage:1,y:555,branch:'jayu',description:'同じ漢字表記をもつ語の比較ノード。個別の中古中国語再構形は未確認。',rules:['中古中国語の再構形は未確認。'],cognates:['二字とも各言語で同じ漢字を用いる']},
  {id:'ja-ko',label:'韓国漢字音【韓国漢字音】\n자유 jayu',stage:2,y:555,branch:'jayu',description:'韓国語 자유。漢字ごとの音は 자（自）＋ 유（由）。',rules:['【韓国漢字音】자 + 유。中古中国語との個別対応は未確認。'],cognates:['「自由」']},
  {id:'ja-ja',label:'日本語【呉音＋漢音】\n自＝ジ・由＝ユウ',stage:3,y:555,branch:'jayu',description:'日本語 自由（じゆう）。自由のジは自の呉音系、由のユウは漢音系として説明される。',rules:['自【呉音】ジ。代表例：自在・自由。','由【漢音】ユウ（イウ）。代表例：由来・自由。'],cognates:['「自らの意思で行えること」']},
  {id:'ja-tw',label:'台湾華語【現代標準音】\nzìyóu / ㄗˋ ㄧㄡˊ',stage:4,y:555,branch:'jayu',description:'台湾華語 自由。ピンイン zìyóu、注音 ㄗˋ ㄧㄡˊ。',rules:['【台湾華語音（現代標準音）】zì + yóu。'],cognates:['「自由」']}
 ],
 edges:['sj','gy','yo','ja'].flatMap((p,i)=>{const y=[90,245,400,555][i],branch=['jeomjeom','gieok','yoksim','jayu'][i];return [[`${p}-root`,`${p}-mc`,'漢字語・中古音は未確認',branch],[`${p}-mc`,`${p}-ko`,'韓国漢字音',branch],[`${p}-mc`,`${p}-ja`,'日本語の字音',branch],[`${p}-mc`,`${p}-tw`,'台湾華語音',branch]].map(e=>({from:e[0],to:e[1],label:e[2],branch:e[3]}))})
};
const LOSER_WORDS=[
 {id:'repeat',y:70,ko:'반복',hanja:'反復',roman:'banbok',ja:'はんぷく',tw:'反覆',pinyin:'fǎnfù',zhuyin:'ㄈㄢˇ ㄈㄨˋ',meaning:'繰り返すこと。台湾華語では通常「反覆」と書く。',jaClass:'日本語【漢音】',twRule:'台湾華語【現代標準音】'},
 {id:'responsibility',y:145,ko:'책임',hanja:'責任',roman:'chaegim',ja:'せきにん',tw:'責任',pinyin:'zérèn',zhuyin:'ㄗㄜˊ ㄖㄣˋ',meaning:'責任。三言語で意味がよく対応する。',jaClass:'日本語【漢音】',twRule:'台湾華語【現代標準音】'},
 {id:'ego',y:220,ko:'이기적',hanja:'利己的',roman:'igijeok',ja:'りこてき',tw:'利己的',pinyin:'lìjǐde',zhuyin:'ㄌㄧˋ ㄐㄧˇ ㄉㄜ˙',meaning:'利己的。台湾華語では日常語として「自私的」もよく使う。',jaClass:'日本語【漢音】',twRule:'台湾華語【現代標準音】'},
 {id:'now',y:295,ko:'지금',hanja:'至今',roman:'jigeum',ja:'今（いま）',tw:'至今',pinyin:'zhìjīn',zhuyin:'ㄓˋ ㄐㄧㄣ',meaning:'韓国語 지금 は「いま」。台湾華語 至今 は「今に至るまで」で意味範囲が異なる。',jaClass:'日本語は通常「今」',twRule:'台湾華語【現代標準音】'},
 {id:'rush',y:370,ko:'질주',hanja:'疾走',roman:'jilju',ja:'しっそう',tw:'疾走',pinyin:'jí zǒu',zhuyin:'ㄐㄧˊ ㄗㄡˇ',meaning:'速く走ること。三言語で意味が近い。',jaClass:'日本語【漢音】',twRule:'台湾華語【現代標準音】'},
 {id:'gaze',y:445,ko:'시선',hanja:'視線',roman:'siseon',ja:'しせん',tw:'視線',pinyin:'shìxiàn',zhuyin:'ㄕˋ ㄒㄧㄢˋ',meaning:'視線、目の向き。表記と基本義がよく対応する。',jaClass:'日本語【漢音】',twRule:'台湾華語【現代標準音】'},
 {id:'regret',y:520,ko:'후회',hanja:'後悔',roman:'huhoe',ja:'こうかい',tw:'後悔',pinyin:'hòuhuǐ',zhuyin:'ㄏㄡˋ ㄏㄨㄟˇ',meaning:'後悔。表記と基本義がよく対応する。',jaClass:'日本語【漢音】',twRule:'台湾華語【現代標準音】'},
 {id:'wander',y:595,ko:'방황',hanja:'彷徨',roman:'banghwang',ja:'彷徨（ほうこう）／さまよう',tw:'彷徨',pinyin:'fánghuáng',zhuyin:'ㄈㄤˊ ㄏㄨㄤˊ',meaning:'あてもなくさまようこと。日本語では動詞「さまよう」が一般的。',jaClass:'日本語【漢語表記・音分類未確認】',twRule:'台湾華語【現代標準音】'}
];
const BIGBANG_LOSER={
 id:'bigbang-loser-sino-words',group:'kanji',name:'BIGBANG「LOSER」：漢字語8語',title:'BIGBANG「LOSER」から拾った漢字語',subtitle:'歌詞本文は載せず、8語の表記・字音・意味だけを比較。矢印は語形比較で、直接の借用経路を示しません。',
 stages:['韓国語・漢字','中古音比較','韓国漢字音','日本語','台湾華語'],
 branches:[['all','すべての語'],...LOSER_WORDS.map(w=>[w.id,`${w.ko}・${w.hanja}`])],
 sources:['raw/articles/BIGBANG – LOSER Lyrics ｜ Genius Lyrics (2026_12_29 10：22：35).html','raw/articles/BIGBANG – LOSER Lyrics ｜ Genius Lyrics (2026_12_29 10：22：35).txt'],
 relatedTrees:[{id:'hanzi',label:'漢字「外」：日本語・韓国語・台湾華語',reason:'韓国漢字音と日本語・台湾華語の字音を対照する漢字語圏の比較。語源や個別の音韻変化が同一という意味ではない。'}],
 notes:'歌詞本文は収録せず、ユーザー提供HTMLから抽出した漢字語8語のみを比較。中古中国語の語ごとの再構音は未確認。日本語の分類は確認できる語だけ示し、確定できない項目は未確認とする。',
 references:[['Genius: BIGBANG – LOSER Lyrics','https://genius.com/Bigbang-loser-lyrics'],['台湾教育部「責任」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=138218'],['台湾教育部「至今」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=114117&la=0&powerMode=0'],['台湾教育部「視線」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=128415&q=1&word=%E8%A6%96%E7%B7%9A'],['台湾教育部「後悔」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=81427']],
 nodes:LOSER_WORDS.flatMap(w=>[
  {id:`${w.id}-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y:w.y,branch:w.id,description:`韓国語 ${w.ko}。対応する漢字表記は ${w.hanja}。`,rules:[`${w.hanja} の字源・中古中国語再構音はこの資料では未確認。`],cognates:[w.meaning]},
  {id:`${w.id}-mc`,label:`${w.hanja}\n中古音は未確認`,stage:1,y:w.y,branch:w.id,description:`${w.hanja} を比較基準として表示。語ごとの中古中国語再構形・直接借用年代は未確認。`,rules:['比較ノード。歴史的な直接継承を断定しない。'],cognates:[w.meaning]},
  {id:`${w.id}-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y:w.y,branch:w.id,description:`韓国漢字音で ${w.ko} と読む。`,rules:[`【韓国漢字音】${w.roman}。個別の中古中国語との音対応は未確認。`],cognates:[w.hanja]},
  {id:`${w.id}-ja`,label:`${w.jaClass}\n${w.hanja} ${w.ja}`,stage:3,y:w.y,branch:w.id,description:`日本語の対応表記・表現は「${w.ja}」。`,rules:[w.jaClass==='日本語【漢語表記・音分類未確認】'?'日本語の音分類は未確認。':'日本語の代表的な熟語音として整理。'],cognates:[w.hanja]},
  {id:`${w.id}-tw`,label:`${w.twRule}\n${w.pinyin} / ${w.zhuyin}`,stage:4,y:w.y,branch:w.id,description:`台湾華語 ${w.tw}。ピンイン ${w.pinyin}、注音 ${w.zhuyin}。`,rules:[`【台湾華語音（現代標準音）】${w.pinyin} / ${w.zhuyin}。文白異読は未確認。`],cognates:[w.meaning]}
 ]),
 edges:LOSER_WORDS.flatMap(w=>[
  {from:`${w.id}-root`,to:`${w.id}-mc`,label:'漢字表記の比較',branch:w.id},
  {from:`${w.id}-mc`,to:`${w.id}-ko`,label:'韓国漢字音',branch:w.id},
  {from:`${w.id}-mc`,to:`${w.id}-ja`,label:'日本語の字音・表現',branch:w.id},
  {from:`${w.id}-mc`,to:`${w.id}-tw`,label:'台湾華語音',branch:w.id}
 ])
};
const DATASETS=[PIE,HANZI,SINO_KOREAN,BIGBANG_LOSER];
const CHARACTER_LIBRARY={
 '外':{core:'「そと・ほか」の意。古い字源説明は資料で解釈が異なるため、形声・会意などの分類はここでは断定しない。',ja:'【呉音】ゲ（外科）／【漢音】ガイ（外国・外部）／【唐音（宋音）】ウイ（外郎）',ko:'（외국・外国・외부・外部・외과・外科・외랑・外郎）',tw:'（外國 wàiguó・外部 wàibù・外科 wàikē・外郎 wàiláng）',relatedWords:[]},
 '漸':{core:'しだいに進む・少しずつ変わる意。字形の成り立ちの細部は未確認。',ja:'【呉音】ゼン（漸進・漸減・漸漸）',ko:'점 jeom（점진・漸進・점감・漸減・점점・漸漸）',tw:'jiàn / ㄐㄧㄢˋ（漸進 jiànjìn・漸減 jiànjiǎn・漸漸 jiànjiàn）',relatedWords:['漸漸','漸進','漸減']},
 '記':{core:'しるす・おぼえる意。言と音符からなる形声字。',ja:'【漢音】キ（記録・記憶・記述）',ko:'기 gi（기록・記錄・기억・記憶・기술・記述）',tw:'jì / ㄐㄧˋ（記錄 jìlù・記憶 jìyì・記述 jìshù）',relatedWords:['記憶','記録','記述'] },
 '憶':{core:'心にとどめておぼえる意。心を意味要素とする形声字。',ja:'【呉音】オク（記憶・追憶・憶念）',ko:'억 eok（기억・記憶・추억・追憶・억념・憶念）',tw:'yì / ㄧˋ（記憶 jìyì・追憶 zhuīyì・憶念 yìniàn）',relatedWords:['記憶','追憶','憶念']},
 '欲':{core:'ほしい・そうしたいと望む意。',ja:'【漢音】ヨク（欲望・欲求・欲心）',ko:'욕 yok（욕망・欲望・욕구・欲求・욕심・欲心）',tw:'yù / ㄩˋ（欲望 yùwàng・欲求 yùqiú・欲心 yùxīn）',relatedWords:['欲心','欲望','欲求']},
 '慾':{core:'欲と通用する字形。望む心・欲望を表す。',ja:'欲の異体・通用字形。音はヨク（欲望）',ko:'욕 yok（慾心・慾望）',tw:'yù / ㄩˋ（慾望 yùwàng）',relatedWords:['慾心','慾望','欲望']},
 '心':{core:'こころ・気持ちを表す象形字。',ja:'【漢音・呉音】シン（心情・安心）',ko:'심 sim（욕심・欲心）',tw:'xīn / ㄒㄧㄣ（中心 zhōngxīn）',relatedWords:['欲心','心情','中心']},
 '自':{core:'みずから・自分。鼻の形をかたどった象形字に由来する。',ja:'【呉音】ジ（自由・自在・自分）',ko:'자 ja（자유・自由・자재・自在・자신・自身）',tw:'zì / ㄗˋ（自由 zìyóu・自在 zìzài・自身 zìshēn）',relatedWords:['自由','自在','自分']},
 '由':{core:'よる・理由・経由を表す。字源の詳細は資料により説明差がある。',ja:'【漢音】ユウ（由来・自由）',ko:'유 yu（자유・自由）',tw:'yóu / ㄧㄡˊ（自由 zìyóu）',relatedWords:['自由','由来','理由']},
 '反':{core:'かえす・そむく意。手をそえて反転する形に由来する会意字とされる。',ja:'【漢音】ハン（反復・反対・反覆）',ko:'반 ban（반복・反復・반대・反對）',tw:'fǎn / ㄈㄢˇ（反覆 fǎnfù・反對 fǎnduì）',relatedWords:['反復','反覆','反対']},
 '復':{core:'もどる・くり返す意。彳を意味要素とする形声字。',ja:'【漢音】フク（反復・復帰・復習）',ko:'복 bok（반복・反復・복귀・復歸・복습・復習）',tw:'fù / ㄈㄨˋ（反覆 fǎnfù・復歸 fùguī・復習 fùxí）',relatedWords:['反復','復帰','復習']},
 '責':{core:'責める・責任を負わせる意。貝を意味要素とする形声字。',ja:'【漢音】セキ（責任・責務）',ko:'책 chaek（책임・責任）',tw:'zé / ㄗㄜˊ（責任 zérèn）',relatedWords:['責任','責務','責任感']},
 '任':{core:'まかせる・役目を負う意。人を意味要素とする形声字。',ja:'【漢音】ニン（責任・任務）',ko:'임 im（책임・責任）',tw:'rèn / ㄖㄣˋ（責任 zérèn）',relatedWords:['責任','任務','任意']},
 '利':{core:'するどい・役に立つ・利益の意。刀を意味要素に含む会意字。',ja:'【漢音】リ（利己・利益）',ko:'리 ri（이기적・利己的）語頭では두음법칙으로 이',tw:'lì / ㄌㄧˋ（利己 lìjǐ）',relatedWords:['利己','利益','利害']},
 '己':{core:'おのれ・自分を表す。字源分類は諸説があるため未確定。',ja:'【漢音】キ（利己・自己）',ko:'기 gi（이기적・利己的）',tw:'jǐ / ㄐㄧˇ（利己 lìjǐ）',relatedWords:['利己','自己','知己']},
 '的':{core:'まと・しるしを表す字から、現代語では修飾関係を示す用法へ広がった。',ja:'【漢音】テキ（利己的・目的）',ko:'적 jeok（이기적・利己的）',tw:'de / ㄉㄜ˙（利己的 lìjǐde）',relatedWords:['利己的','目的','的確']},
 '至':{core:'いたる・到着する意。矢が地に届く形に由来する指事・象形的説明がある。',ja:'【漢音】シ（至今・至急）',ko:'지 ji（지금・至今）',tw:'zhì / ㄓˋ（至今 zhìjīn）',relatedWords:['至今','至急','冬至']},
 '今':{core:'いま・現在。',ja:'【漢音】キン（今後・古今）',ko:'금 geum（지금・至今）',tw:'jīn / ㄐㄧㄣ（至今 zhìjīn）',relatedWords:['至今','今後','古今']},
 '疾':{core:'病・速さ・急な動きを表す。',ja:'【漢音】シツ（疾走・疾病）',ko:'질 jil（질주・疾走）',tw:'jí / ㄐㄧˊ（疾走 jí zǒu）',relatedWords:['疾走','疾病','疾風']},
 '走':{core:'はしる意。古い字形は人が走る姿を表す。',ja:'【漢音】ソウ（疾走・走行）',ko:'주 ju（질주・疾走）',tw:'zǒu / ㄗㄡˇ（疾走 jí zǒu）',relatedWords:['疾走','走行','競走']},
 '視':{core:'見る・注意して見る意。見を意味要素とする形声字。',ja:'【漢音】シ（視線・視覚）',ko:'시 si（시선・視線）',tw:'shì / ㄕˋ（視線 shìxiàn）',relatedWords:['視線','視覚','視野']},
 '線':{core:'糸のように細長く続くもの。糸を意味要素とする形声字。',ja:'【漢音】セン（視線・線路）',ko:'선 seon（시선・視線）',tw:'xiàn / ㄒㄧㄢˋ（視線 shìxiàn）',relatedWords:['視線','線路','直線']},
 '後':{core:'うしろ・あと。行く人の後ろに続く意を表す。',ja:'【漢音】コウ／【呉音】ゴ（後悔・午後）',ko:'후 hu（후회・後悔）',tw:'hòu / ㄏㄡˋ（後悔 hòuhuǐ）',relatedWords:['後悔','午後','後日']},
 '悔':{core:'くやむ・後から悔いる意。心を意味要素とする形声字。',ja:'【漢音】カイ（後悔・悔恨）',ko:'회 hoe（후회・後悔）',tw:'huǐ / ㄏㄨㄟˇ（後悔 hòuhuǐ）',relatedWords:['後悔','悔恨','懺悔']},
 '彷':{core:'さまよう・似る意。字源と日本語の字音分類は個別確認が必要。',ja:'彷徨（ほうこう）。音分類は未確認',ko:'방 bang（방황・彷徨）',tw:'fáng / ㄈㄤˊ（彷徨 fánghuáng）',relatedWords:['彷徨','彷彿','彷徨하다']},
 '徨':{core:'あてもなく歩く意を表す彷徨の構成字。字源の細部は未確認。',ja:'彷徨（ほうこう）。音分類は未確認',ko:'황 hwang（방황・彷徨）',tw:'huáng / ㄏㄨㄤˊ（彷徨 fánghuáng）',relatedWords:['彷徨','彷徨하다']},
 '瞬':{core:'またたく・きわめて短い時間。目を意味要素とする形声字。',ja:'【漢音】シュン（瞬間・一瞬）',ko:'순 sun（순간・瞬間）',tw:'shùn / ㄕㄨㄣˋ（瞬間 shùnjiān）',relatedWords:['瞬間','一瞬','瞬時']},
 '間':{core:'あいだ・空間・時間の区切り。門のすきまから月が見える形に由来する会意字。',ja:'【漢音】カン（瞬間・時間）',ko:'간 gan（순간・瞬間）',tw:'jiān / ㄐㄧㄢ（瞬間 shùnjiān）',relatedWords:['瞬間','時間','空間']},
 '理':{core:'玉のすじ目・ことわりを表す。玉を意味要素とする形声字。',ja:'【漢音】リ（理由・理論）',ko:'리 ri（이유・理由。語頭では두음법칙で이）',tw:'lǐ / ㄌㄧˇ（理由 lǐyóu）',relatedWords:['理由','理論','理性']},
 '世':{core:'一代・世代・世の中を表す。字形の成り立ちには複数の説明がある。',ja:'【呉音】セ／【漢音】セイ（世間・世界）',ko:'세 se（세상・世上）',tw:'shì / ㄕˋ（世上 shìshàng）',relatedWords:['世上','世界','世間']},
 '上':{core:'うえ・のぼる意。位置関係を示す指事字。',ja:'【呉音】ジョウ／【漢音】ショウ（上昇・上手・世上）',ko:'상 sang（상승・上昇、세상・世上）',tw:'shàng / ㄕㄤˋ（上升 shàngshēng・世上 shìshàng）',relatedWords:['上昇','上升','世上','上手','以上']},
 '時':{core:'とき・時刻。日と寺を組み合わせた形声字。',ja:'【呉音】ジ（時節・時代）',ko:'시 si（시절・時節）',tw:'shí / ㄕˊ（時節 shíjié）',relatedWords:['時節','時代','時刻']},
 '節':{core:'ふし・区切り・節度。竹を意味要素とする形声字。',ja:'【漢音】セツ（時節・季節）',ko:'절 jeol（시절・時節）',tw:'jié / ㄐㄧㄝˊ（時節 shíjié）',relatedWords:['時節','季節','節約']},
 '幸':{core:'さいわい・めぐりあわせを表す。',ja:'【漢音】コウ（幸福・幸運）',ko:'행 haeng（행복・幸福）',tw:'xìng / ㄒㄧㄥˋ（幸福 xìngfú）',relatedWords:['幸福','幸運','幸甚']},
 '福':{core:'さいわい・豊かな恵みを表す。示を意味要素とする形声字。',ja:'【漢音】フク（幸福・福祉）',ko:'복 bok（행복・幸福）',tw:'fú / ㄈㄨˊ（幸福 xìngfú）',relatedWords:['幸福','福祉','祝福']},
 '永':{core:'ながい・長く続く意。水が長く流れる形に由来する説明がある。',ja:'【漢音】エイ（永遠・永続）',ko:'영 yeong（영원・永遠）',tw:'yǒng / ㄩㄥˇ（永遠 yǒngyuǎn）',relatedWords:['永遠','永続','永久']},
 '遠':{core:'遠い・距離がある意。辵を意味要素とする形声字。',ja:'【漢音】エン（永遠・遠方）',ko:'원 won（영원・永遠）',tw:'yuǎn / ㄩㄢˇ（永遠 yǒngyuǎn）',relatedWords:['永遠','遠方','遠足']},
 '恍':{core:'ぼんやりする・うっとりする意。心を意味要素とする形声字。',ja:'【漢音】コウ（恍惚）',ko:'황 hwang（황홀・恍惚）',tw:'huǎng / ㄏㄨㄤˇ（恍惚 huǎnghū）',relatedWords:['恍惚','恍然','恍若']},
 '惚':{core:'うっとりする・心を奪われる意。心を意味要素とする形声字。',ja:'【漢音】コツ（恍惚）',ko:'홀 hol（황홀・恍惚）',tw:'hū / ㄏㄨ（恍惚 huǎnghū）',relatedWords:['恍惚','恍惚境']},
 '境':{core:'さかい・範囲・状態を表す。土を意味要素とする形声字。',ja:'【呉音】キョウ（境界・境地）',ko:'경 gyeong（황홀경・恍惚境）',tw:'jìng / ㄐㄧㄥˋ（境界 jìngjiè）',relatedWords:['恍惚境','境界','境地']},
 '昇':{core:'日が上ること・高くなること。字源の細部は未確認。',ja:'【呉音・漢音】ショウ（上昇・昇進）',ko:'승 seung（상승・上昇）',tw:'shēng / ㄕㄥ（上升 shàngshēng）',relatedWords:['上昇','昇進','上升']}
};
function buildCharacterCards(chars){return [...new Set([...chars])].map(character=>({character,...(CHARACTER_LIBRARY[character]||{core:'コアイメージは未確認。',ja:'字音分類は未確認。',ko:'漢字音は未確認。',tw:'台湾華語音は未確認。',relatedWords:[]})}))}
function attachMapTerms(dataset,words){
 const byCharacter=new Map((dataset.characterCards||[]).map(card=>[card.character,[]]));
 for(const word of words){
  const hanja=word.hanja||word.tw||'';
  const jaTerm=word.mapJaTerm||word.tw||hanja;
  const jaReading=word.mapJaReading||word.jaReading||word.ja||'';
  const twTerm=word.tw||hanja;
  const twReading=word.pinyin||'';
  const koTerm={language:'ko',hangul:word.ko||'',hanja:word.mapKoHanja||canonicalHanja(hanja),reading:word.roman||''};
  const examples=[{language:'ja',term:jaTerm,reading:jaReading},koTerm,{language:'tw',term:twTerm,reading:twReading}];
  for(const character of new Set([...hanja]))if(byCharacter.has(character))byCharacter.get(character).push(...examples);
 }
 for(const card of dataset.characterCards||[]){const seen=new Set();card.mapTerms=(byCharacter.get(card.character)||[]).filter(node=>{const key=node.language==='ko'?`${node.hangul}|${node.hanja}`:`${node.term}|${node.reading}`;if(seen.has(key))return false;seen.add(key);return true})}
}
function canonicalHanja(text){return ({'外國':'外国','外部':'外部','外科':'外科','外郎':'外郎','傷處':'傷処','萬歲':'万歳','經路':'経路','周波數':'周波数','復歸':'復帰'})[text]||text}
HANZI.characterCards=buildCharacterCards('外');
attachMapTerms(HANZI,[
 {hanja:'外科',ko:'외과',roman:'oegwa',jaReading:'げか',mapJaTerm:'外科',tw:'外科',pinyin:'wàikē'},
 {hanja:'外部',ko:'외부',roman:'oebu',jaReading:'がいぶ',mapJaTerm:'外部',tw:'外部',pinyin:'wàibù'},
 {hanja:'外国',ko:'외국',roman:'oeguk',jaReading:'がいこく',mapJaTerm:'外国',tw:'外國',pinyin:'wàiguó'},
 {hanja:'外郎',ko:'외랑',roman:'oerang',jaReading:'ういろう',mapJaTerm:'外郎',tw:'外郎',pinyin:'wàiláng'}
]);
SINO_KOREAN.characterCards=buildCharacterCards('漸記憶欲慾心自由');
attachMapTerms(SINO_KOREAN,[
 {hanja:'漸漸',ko:'점점',roman:'jeomjeom',jaReading:'ぜんぜん',tw:'漸漸',pinyin:'jiànjiàn'},
 {hanja:'記憶',ko:'기억',roman:'gieok',jaReading:'きおく',tw:'記憶',pinyin:'jìyì'},
 {hanja:'欲心',ko:'욕심',roman:'yoksim',jaReading:'よくしん',tw:'欲心',pinyin:'yùxīn'},
 {hanja:'自由',ko:'자유',roman:'jayu',jaReading:'じゆう',tw:'自由',pinyin:'zìyóu'}
]);
BIGBANG_LOSER.characterCards=buildCharacterCards('反復責任利己的至今疾走視線後悔彷徨');
attachMapTerms(BIGBANG_LOSER,LOSER_WORDS.map(w=>({...w,jaReading:w.ja,mapJaTerm:w.ja==='今（いま）'?'今':w.hanja})));
const LAST_DANCE_WORDS=[
 {id:'rise',y:45,ko:'상승',hanja:'上昇',roman:'sangseung',ja:'上昇',jaReading:'じょうしょう',tw:'上升',pinyin:'shàngshēng',zhuyin:'ㄕㄤˋ ㄕㄥ',meaning:'位置・程度が高くなること。台湾華語では通常「上升」と表す。'},
 {id:'memory',y:85,ko:'기억',hanja:'記憶',roman:'gieok',ja:'きおく',tw:'記憶',pinyin:'jìyì',zhuyin:'ㄐㄧˋ ㄧˋ',meaning:'覚えていること。三言語でよく対応する。'},
 {id:'moment',y:160,ko:'순간',hanja:'瞬間',roman:'sungan',ja:'しゅんかん',tw:'瞬間',pinyin:'shùnjiān',zhuyin:'ㄕㄨㄣˋ ㄐㄧㄢ',meaning:'ごく短い時間・ひととき。'},
 {id:'reason',y:235,ko:'이유',hanja:'理由',roman:'iyu',ja:'りゆう',tw:'理由',pinyin:'lǐyóu',zhuyin:'ㄌㄧˇ ㄧㄡˊ',meaning:'理由・わけ。韓国語の語頭 이 は漢字音 리 に頭音法則が働いた形。'},
 {id:'world',y:310,ko:'세상',hanja:'世上',roman:'sesang',ja:'世の中／世上（せじょう）',tw:'世上',pinyin:'shìshàng',zhuyin:'ㄕˋ ㄕㄤˋ',meaning:'世の中。日本語では「世の中」が日常的。'},
 {id:'season',y:385,ko:'시절',hanja:'時節',roman:'sijeol',ja:'じせつ',tw:'時節',pinyin:'shíjié',zhuyin:'ㄕˊ ㄐㄧㄝˊ',meaning:'時期・季節。語ごとに用法や頻度は異なる。'},
 {id:'happiness',y:460,ko:'행복',hanja:'幸福',roman:'haengbok',ja:'こうふく',tw:'幸福',pinyin:'xìngfú',zhuyin:'ㄒㄧㄥˋ ㄈㄨˊ',meaning:'幸福・幸せ。'},
 {id:'eternity',y:535,ko:'영원',hanja:'永遠',roman:'yeongwon',ja:'えいえん',tw:'永遠',pinyin:'yǒngyuǎn',zhuyin:'ㄩㄥˇ ㄩㄢˇ',meaning:'いつまでも続くこと・永遠。'},
 {id:'ecstasy',y:610,ko:'황홀경',hanja:'恍惚境',roman:'hwangholgyeong',ja:'恍惚（こうこつ）',tw:'恍惚',pinyin:'huǎnghū',zhuyin:'ㄏㄨㄤˇ ㄏㄨ',meaning:'心を奪われ、うっとりする状態。韓国語の 황홀경 は境を加えた語形。'}
];
const BIGBANG_LAST_DANCE={
 id:'bigbang-last-dance-sino-words',group:'kanji',name:'BIGBANG「LAST DANCE」：漢字語9語',title:'BIGBANG「LAST DANCE」から拾った漢字語',subtitle:'歌詞本文は載せず、漢字語の表記・字音・意味だけを比較。矢印は語形比較で、直接の借用経路を示しません。',
 stages:['韓国語・漢字','中古音比較','韓国漢字音','日本語','台湾華語'],
 branches:[['all','すべての語'],...LAST_DANCE_WORDS.map(w=>[w.id,`${w.ko}・${w.hanja}`])],
 sources:['raw/articles/BIGBANG – LAST DANCE Lyrics ｜ Genius Lyrics (2026_12_29 12：58：05).html','raw/articles/BIGBANG – LAST DANCE Lyrics ｜ Genius Lyrics (2026_12_29 12：58：05).txt','raw/notes/brainstorm_20261229_190552_950.md'],
 relatedTrees:[{id:'sino-korean-lyrics',label:'韓国語の漢字語：점점・기억・욕심・자유',reason:'기억（記憶）が共通語として現れ、韓国漢字音と日本語・台湾華語の対応を比較できる。'},{id:'bigbang-loser-sino-words',label:'BIGBANG「LOSER」の漢字語比較',reason:'同じBIGBANGの歌詞から韓国語漢字語を抽出した比較コーパス。'}],
 notes:'歌詞本文は収録せず、ユーザー提供HTMLから抽出した漢字語8語に、漢字ブレストメモ由来の「上昇」を追加。中古中国語の語ごとの再構音は未確認。恍惚境の日本語・台湾華語は字面どおりの一般語ではなく、対応する「恍惚」を示した。',
 references:[['Genius: BIGBANG – LAST DANCE Lyrics','https://genius.com/Bigbang-last-dance-lyrics'],['台湾教育部「記憶」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=88700&la=0&powerMode=0'],['韓国国立国語院「영원」','https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=68423'],['韓国国立国語院「황홀」','https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=87889'],['日本文化庁「常用漢字表」','https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/kanji_kako/42/pdf/kaitei_kanjihyoshian.pdf'],['台湾教育部「上升」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=132130&la=1&powerMode=0']],
 nodes:LAST_DANCE_WORDS.flatMap(w=>[
  {id:`${w.id}-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y:w.y,branch:w.id,description:`韓国語 ${w.ko}。対応する漢字表記は ${w.hanja}。`,rules:[`${w.hanja} の語ごとの中古中国語再構音は未確認。`],cognates:[w.meaning]},
  {id:`${w.id}-mc`,label:`${w.hanja}\n中古音は未確認`,stage:1,y:w.y,branch:w.id,description:`${w.hanja} を比較基準として表示。直接借用年代はこの資料から確定できない。`,rules:['比較ノード。歴史的な直接継承を断定しない。'],cognates:[w.meaning]},
  {id:`${w.id}-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y:w.y,branch:w.id,description:`韓国漢字音で ${w.ko} と読む。`,rules:[`【韓国漢字音】${w.roman}。個別の中古中国語との音対応は未確認。`],cognates:[w.hanja]},
  {id:`${w.id}-ja`,label:`日本語【漢音など】\n${w.hanja} ${w.ja}`,stage:3,y:w.y,branch:w.id,description:`日本語の対応表記・表現は「${w.ja}」。`,rules:['代表的な日本語表現を比較。個々の字音層を確認できないものは未確定。'],cognates:[w.hanja]},
  {id:`${w.id}-tw`,label:`台湾華語【現代標準音】\n${w.pinyin} / ${w.zhuyin}`,stage:4,y:w.y,branch:w.id,description:`台湾華語 ${w.tw}。ピンイン ${w.pinyin}、注音 ${w.zhuyin}。`,rules:[`【台湾華語音（現代標準音）】${w.pinyin} / ${w.zhuyin}。`],cognates:[w.meaning]}
 ]),
 edges:LAST_DANCE_WORDS.flatMap(w=>[
  {from:`${w.id}-root`,to:`${w.id}-mc`,label:'漢字表記の比較',branch:w.id},
  {from:`${w.id}-mc`,to:`${w.id}-ko`,label:'韓国漢字音',branch:w.id},
  {from:`${w.id}-mc`,to:`${w.id}-ja`,label:'日本語の字音・表現',branch:w.id},
  {from:`${w.id}-mc`,to:`${w.id}-tw`,label:'台湾華語音',branch:w.id}
 ])
};
SINO_KOREAN.relatedTrees.push({id:BIGBANG_LAST_DANCE.id,label:BIGBANG_LAST_DANCE.name,reason:'기억（記憶）が共通語として現れ、韓国漢字音と日本語・台湾華語の対応を比較できる。'});
BIGBANG_LOSER.relatedTrees.push({id:BIGBANG_LAST_DANCE.id,label:BIGBANG_LAST_DANCE.name,reason:'同じBIGBANGの歌詞から韓国語漢字語を抽出した比較コーパス。'});
BIGBANG_LAST_DANCE.characterCards=buildCharacterCards('記憶瞬間理由世上時節幸福永遠恍惚境上昇');
attachMapTerms(BIGBANG_LAST_DANCE,LAST_DANCE_WORDS.map(w=>({...w,jaReading:w.jaReading||w.ja,mapJaTerm:w.hanja})));
const upperCharacterCard=BIGBANG_LAST_DANCE.characterCards.find(card=>card.character==='上');
upperCharacterCard.mapTerms.push(
 {language:'ja',term:'以上',reading:'いじょう'},
 {language:'ko',hangul:'이상',hanja:'以上',reading:'isang'},
 {language:'tw',term:'以上',reading:'yǐshàng'}
);
DATASETS.push(BIGBANG_LAST_DANCE);
const STUDIO54_WORDS=[
 {id:'complete',y:70,ko:'완전',hanja:'完全',roman:'wanjeon',ja:'完＝【漢音】カン・全＝【呉音】ゼン（かんぜん）',tw:'完全',pinyin:'wánquán',zhuyin:'ㄨㄢˊ ㄑㄩㄢˊ',meaning:'欠けるところがなく、全体にわたること。'},
 {id:'wound',y:110,ko:'상처',hanja:'傷處',roman:'sangcheo',ja:'傷・傷口（きず・きずぐち）',tw:'傷處',pinyin:'shāngchù',zhuyin:'ㄕㄤ ㄔㄨˋ',meaning:'傷ついた箇所。日本語では「傷」「傷口」が自然。'},
 {id:'ointment',y:150,ko:'연고',hanja:'軟膏',roman:'yeongo',ja:'軟＝【慣用音】ナン・膏＝【呉音・漢音】コウ（なんこう）',tw:'軟膏',pinyin:'ruǎngāo',zhuyin:'ㄖㄨㄢˇ ㄍㄠ',meaning:'皮膚などに塗る半固形の薬剤。'},
 {id:'karma',y:190,ko:'업보',hanja:'業報',roman:'eopbo',ja:'ごうほう（呉音系）',tw:'業報',pinyin:'yèbào',zhuyin:'ㄧㄝˋ ㄅㄠˋ',meaning:'仏教語。行為の結果として受ける報い。'},
 {id:'long_live',y:230,ko:'만세',hanja:'萬歲',roman:'manse',ja:'万歳（ばんざい：万＝【漢音】バン・歳＝【呉音】サイ）',tw:'萬歲',pinyin:'wànsuì',zhuyin:'ㄨㄢˋ ㄙㄨㄟˋ',meaning:'祝賀や歓呼のことば。'},
 {id:'twenties',y:270,ko:'이십대',hanja:'二十代',roman:'isipdae',ja:'20代（にじゅうだい：二・十・代はいずれも呉音系）',tw:'二十多歲',pinyin:'èrshí duō suì',zhuyin:'ㄦˋ ㄕˊ ㄉㄨㄛ ㄙㄨㄟˋ',meaning:'二十歳から二十九歳までの年代。台湾華語では二十多歲が自然。'},
 {id:'liberation',y:310,ko:'해방',hanja:'解放',roman:'haebang',ja:'【漢音】カイホウ',tw:'解放',pinyin:'jiěfàng',zhuyin:'ㄐㄧㄝˇ ㄈㄤˋ',meaning:'束縛を取り除くこと。'},
 {id:'proclamation',y:350,ko:'선포',hanja:'宣布',roman:'seonpo',ja:'【漢音】センプ',tw:'宣布',pinyin:'xuānbù',zhuyin:'ㄒㄩㄢ ㄅㄨˋ',meaning:'公に告げ知らせること。'},
 {id:'frequency',y:390,ko:'주파수',hanja:'周波數',roman:'juhwasu',ja:'周・波・数の【漢音】（しゅうはすう）',tw:'周波數',pinyin:'zhōubōshù',zhuyin:'ㄓㄡ ㄅㄛ ㄕㄨˋ',meaning:'周期的な振動が単位時間内に繰り返される回数。'},
 {id:'warning',y:430,ko:'경고',hanja:'警告',roman:'gyeonggo',ja:'【漢音】ケイコク',tw:'警告',pinyin:'jǐnggào',zhuyin:'ㄐㄧㄥˇ ㄍㄠˋ',meaning:'危険などを前もって知らせ、注意を促すこと。'},
 {id:'higher_dimension',y:470,ko:'고차원',hanja:'高次元',roman:'gochawon',ja:'高＝【漢音】コウ・次＝【呉音】ジ・元＝【漢音】ゲン（こうじげん）',tw:'高維度',pinyin:'gāo wéidù',zhuyin:'ㄍㄠ ㄨㄟˊ ㄉㄨˋ',meaning:'高い次元。台湾華語では高維度が一般的。'},
 {id:'route',y:510,ko:'경로',hanja:'經路',roman:'gyeongno',ja:'経路（経・路ともに【漢音】ケイ・ロ）',tw:'路徑',pinyin:'lùjìng',zhuyin:'ㄌㄨˋ ㄐㄧㄥˋ',meaning:'通る道筋。台湾華語では路徑が一般的。'},
 {id:'necessary',y:550,ko:'필요',hanja:'必要',roman:'pilyo',ja:'【漢音】ヒツヨウ',tw:'必要',pinyin:'bìyào',zhuyin:'ㄅㄧˋ ㄧㄠˋ',meaning:'なくてはならないこと。'},
 {id:'freedom',y:590,ko:'자유',hanja:'自由',roman:'jayu',ja:'【呉音】ジユウ',tw:'自由',pinyin:'zìyóu',zhuyin:'ㄗˋ ㄧㄡˊ',meaning:'外から拘束されず、自分の意志で行えること。'},
 {id:'farewell',y:630,ko:'이별',hanja:'離別',roman:'ibyeol',ja:'【漢音】りべつ・和語「別れ」',tw:'離別',pinyin:'líbié',zhuyin:'ㄌㄧˊ ㄅㄧㄝˊ',meaning:'別れること。日本語の日常語では「別れ」がよく使われる。'}
];
const BIGBANG_STUDIO54={
 id:'bigbang-studio54-sino-words',group:'kanji',name:'T.O.P「Studio54」：漢字語とブレスト語',title:'T.O.P「완전미쳤어! (Studio54)」から拾った漢字語',subtitle:'歌詞本文は載せず、漢字語とブレストメモの語彙を比較。語形の共通性は直接借用経路を示しません。',
 stages:['漢字語の表記','比較の基準','韓国漢字音','日本語','台湾華語'],
 branches:[['all','すべての語'],...STUDIO54_WORDS.map(w=>[w.id,`${w.ko}・${w.hanja}`]),['perfect','완벽・完璧'],['solution','해결・解決'],['understanding','요해・了解']],
 sources:['raw/articles/T.O.P – 완전미쳤어! (Studio54) Lyrics ｜ Genius Lyrics (2026_12_29 14：23：00).html','raw/articles/T.O.P – 완전미쳤어! (Studio54) Lyrics ｜ Genius Lyrics (2026_12_29 14：23：00).txt','raw/notes/brainstorm_20261230_145207_229.md','raw/notes/brainstorm_20261230_145330_341.md','raw/notes/brainstorm_20261230_145343_111.md','raw/notes/brainstorm_20270102_083640_128.md'],
 relatedTrees:[{id:'sino-korean-lyrics',label:'韓国語の漢字語：점점・기억・욕심・자유',reason:'자유（自由）が共通語として含まれ、日韓台の漢字語を同じ形式で比較できる。'},{id:'bigbang-last-dance-sino-words',label:'BIGBANG「LAST DANCE」の漢字語比較',reason:'BIGBANG関連アーティストT.O.Pのソロ曲と比較する歌詞コーパス上の関連。語源上の共通変化を示すものではない。'},{id:'bigbang-loser-sino-words',label:'BIGBANG「LOSER」の漢字語比較',reason:'BIGBANG関連アーティストT.O.Pのソロ曲と比較する歌詞コーパス上のつながり。'}],
 notes:'歌詞本文は収録せず、確認できた漢字語15語と raw/notes の追加語を比較。完璧・解決は三言語で対応語が確認できる。了解は日本語・台湾華語で同形語が一般的だが、韓国語 요해（了解）は用例が限られる。油断は日本語固有の語彙として扱い、韓国語 방심（放心）・台湾華語 疏忽 shūhū は意味上の対応語。個別の中古中国語再構音・借用年代は未確認。',
 references:[['Genius: T.O.P – Studio54','https://genius.com/Top-studio54-lyrics'],['台湾教育部「完全」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=161566&la=0&powerMode=0'],['台湾教育部「了解」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=63145&la=0&powerMode=0'],['韓国語「요해（了解）」','https://ko.wiktionary.org/wiki/%EC%9A%94%ED%95%B4'],['台湾教育部「軟膏」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=136893&la=0&powerMode=0'],['台湾教育部「解放」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=90597&q=1&word=%E6%94%BE'],['台湾教育部「自由」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=133539&ver=4'],['台湾教育部「離別」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=61615&q=1&word=22']],
 nodes:STUDIO54_WORDS.flatMap(w=>[
  {id:`${w.id}-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y:w.y,branch:w.id,description:`韓国語 ${w.ko}。対応する漢字表記は ${w.hanja}。`,rules:['歌詞本文ではなく語彙単位を比較。個別の借用年代は未確認。'],cognates:[w.meaning]},
  {id:`${w.id}-hanja`,label:`${w.hanja}\n漢字語比較`,stage:1,y:w.y,branch:w.id,description:`${w.hanja} の字形・語義を比較基準として置く。`,rules:['共有漢字は比較上の基準で、直接借用経路を断定しない。'],cognates:[w.meaning]},
  {id:`${w.id}-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y:w.y,branch:w.id,description:`韓国漢字音 ${w.ko}。`,rules:[`【韓国漢字音】${w.roman}。個別の中古中国語との音対応は未確認。`],cognates:[w.hanja]},
  {id:`${w.id}-ja`,label:`日本語【字音・対応語】\n${w.ja}`,stage:3,y:w.y,branch:w.id,description:`日本語の読み・自然な対応表現: ${w.ja}。`,rules:['字音の分類を確認できない語は、読みの分類を断定しない。'],cognates:[w.hanja]},
  {id:`${w.id}-tw`,label:`台湾華語【現代標準音】\n${w.pinyin} / ${w.zhuyin}`,stage:4,y:w.y,branch:w.id,description:`台湾華語の対応表現 ${w.tw}。`,rules:[`【台湾華語音（現代標準音）】${w.pinyin} / ${w.zhuyin}。`],cognates:[w.meaning]}
 ]),
 edges:STUDIO54_WORDS.flatMap(w=>[
  {from:`${w.id}-root`,to:`${w.id}-hanja`,label:'漢字表記の比較',branch:w.id},
  {from:`${w.id}-hanja`,to:`${w.id}-ko`,label:'韓国漢字音',branch:w.id},
  {from:`${w.id}-hanja`,to:`${w.id}-ja`,label:'日本語の字音・対応語',branch:w.id},
  {from:`${w.id}-hanja`,to:`${w.id}-tw`,label:'台湾華語音・語彙',branch:w.id}
 ])
};
const studioChars=[...new Set(STUDIO54_WORDS.flatMap(w=>[...w.hanja]))];
BIGBANG_STUDIO54.characterCards=studioChars.map(character=>{const related=STUDIO54_WORDS.filter(w=>w.hanja.includes(character));return{character,core:'この資料で確認できる語例から整理。単字の字源・独立したコアイメージは未確認。',ja:`語例: ${related.map(w=>`${w.ja}（${w.hanja}）`).join('・')}`,ko:`語例: ${related.map(w=>`${w.ko} (${w.hanja})`).join('・')}`,tw:`語例: ${related.map(w=>`${w.tw}（${w.pinyin} / ${w.zhuyin}）`).join('・')}`,relatedWords:related.map(w=>`${w.ko} (${w.hanja})`)}});
attachMapTerms(BIGBANG_STUDIO54,STUDIO54_WORDS.map(w=>({...w,jaReading:w.id==='complete'?'かんぜん':w.id==='wound'?'きず':w.id==='ointment'?'なんこう':w.id==='karma'?'ごうほう':w.id==='long_live'?'ばんざい':w.id==='twenties'?'にじゅうだい':w.id==='liberation'?'かいほう':w.id==='proclamation'?'せんぷ':w.id==='frequency'?'しゅうはすう':w.id==='warning'?'けいこく':w.id==='higher_dimension'?'こうじげん':w.id==='route'?'けいろ':w.id==='necessary'?'ひつよう':w.id==='freedom'?'じゆう':'りべつ',mapJaTerm:w.id==='twenties'?'二十代':w.id==='higher_dimension'?'高次元':w.id==='route'?'経路':w.id==='frequency'?'周波数':w.id==='long_live'?'万歳':w.hanja})));
const brainstormWords=[
 {id:'perfect',y:685,ko:'완벽',hanja:'完璧',roman:'wanbyeok',ja:'完璧（かんぺき）',tw:'完美',pinyin:'wánměi',zhuyin:'ㄨㄢˊ ㄇㄟˇ',meaning:'欠点がなく完全なこと。台湾華語の一般的な対応語は完美。'},
 {id:'solution',y:725,ko:'해결',hanja:'解決',roman:'haegyeol',ja:'解決（かいけつ）',tw:'解決',pinyin:'jiějué',zhuyin:'ㄐㄧㄝˇ ㄐㄩㄝˊ',meaning:'問題を解いて片づけること。'},
 {id:'understanding',y:765,ko:'요해',hanja:'了解',roman:'yohae',ja:'了解（りょうかい）',tw:'了解',pinyin:'liǎojiě',zhuyin:'ㄌㄧㄠˇ ㄐㄧㄝˇ',meaning:'事情を理解すること。韓国語 요해（了解）は用例が限られ、一般的には 이해（理解）がよく使われる。'}
];
BIGBANG_STUDIO54.branches.push(...brainstormWords.map(w=>[w.id,`${w.ko}・${w.hanja}`]));
BIGBANG_STUDIO54.nodes.push(...brainstormWords.flatMap(w=>[
 {id:`${w.id}-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y:w.y,branch:w.id,description:`ブレストメモ由来の語。${w.meaning}`,rules:['語彙対応の比較。直接借用経路や個別の中古中国語再構音は未確認。'],cognates:[w.meaning]},
 {id:`${w.id}-hanja`,label:`${w.hanja}\n漢字語比較`,stage:1,y:w.y,branch:w.id,description:`${w.hanja} を比較の基準にする。`,rules:['字形共有は比較上の基準で、直接借用を断定しない。'],cognates:[w.meaning]},
 {id:`${w.id}-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y:w.y,branch:w.id,description:`韓国語 ${w.ko} (${w.hanja})。`,rules:[`【韓国漢字音】${w.roman}。`],cognates:[w.hanja]},
 {id:`${w.id}-ja`,label:`日本語【漢字音】\n${w.ja}`,stage:3,y:w.y,branch:w.id,description:`日本語の表記・読み: ${w.ja}。`,rules:['語全体の読み。各字の音分類を一律に断定しない。'],cognates:[w.hanja]},
 {id:`${w.id}-tw`,label:`台湾華語【現代標準音】\n${w.pinyin} / ${w.zhuyin}`,stage:4,y:w.y,branch:w.id,description:`台湾華語 ${w.tw}。`,rules:[`【台湾華語音（現代標準音）】${w.pinyin} / ${w.zhuyin}。`],cognates:[w.meaning]}
]));
BIGBANG_STUDIO54.edges.push(...brainstormWords.flatMap(w=>[
 {from:`${w.id}-root`,to:`${w.id}-hanja`,label:'漢字表記の比較',branch:w.id},
 {from:`${w.id}-hanja`,to:`${w.id}-ko`,label:'韓国漢字音',branch:w.id},
 {from:`${w.id}-hanja`,to:`${w.id}-ja`,label:'日本語の字音・語彙',branch:w.id},
 {from:`${w.id}-hanja`,to:`${w.id}-tw`,label:'台湾華語音・語彙',branch:w.id}
]));
const extraChars=[...new Set(brainstormWords.flatMap(w=>[...w.hanja]))];
for(const character of extraChars)if(!BIGBANG_STUDIO54.characterCards.some(card=>card.character===character))BIGBANG_STUDIO54.characterCards.push({character,core:'字源・単字のコアイメージは未確認。',ja:'字音分類と熟語例は語別に確認。',ko:'韓国漢字音は語例を参照。',tw:'台湾華語音は語例を参照。',relatedWords:[]});
const brainstormCharacterInfo={
 '完':{core:'欠けるところがない・仕上がる意。字源の細部は未確認。',ja:'【漢音】カン（完全・完了）',ko:'완 wan（완전・完全）',tw:'wán / ㄨㄢˊ（完全 wánquán）'},
 '璧':{core:'平たく円い玉器を表す。字源の細部は未確認。',ja:'【漢音】ヘキ（完璧）',ko:'벽 byeok（완벽・完璧）',tw:'bì / ㄅㄧˋ（完璧 wánbì）'},
 '解':{core:'分ける・ほどく・理解する意。字源分類の詳細は未確認。',ja:'【漢音】カイ（解決・了解）',ko:'해 hae（해결・解決）',tw:'jiě / ㄐㄧㄝˇ（解決 jiějué・了解 liǎojiě）'},
 '決':{core:'決める・水が堤を切って流れる意を含む。字源の細部は未確認。',ja:'【漢音】ケツ（解決・決定）',ko:'결 gyeol（해결・解決）',tw:'jué / ㄐㄩㄝˊ（解決 jiějué）'},
 '了':{core:'終わる・明らかになる意。字源分類の詳細は未確認。',ja:'【漢音】リョウ（了解・了承）',ko:'료 ryo（요해・了解。語頭では두음법칙で요）',tw:'liǎo / ㄌㄧㄠˇ（了解 liǎojiě）'}
};
for(const card of BIGBANG_STUDIO54.characterCards)if(brainstormCharacterInfo[card.character])Object.assign(card,brainstormCharacterInfo[card.character]);
BIGBANG_STUDIO54.characterCards.forEach(card=>{const related=brainstormWords.filter(w=>w.hanja.includes(card.character));if(related.length){card.relatedWords=[...new Set([...(card.relatedWords||[]),...related.map(w=>`${w.ko} (${w.hanja})`)])];card.ja+=` / ${related.map(w=>w.ja).join('・')}`;card.ko+=` / ${related.map(w=>`${w.ko} (${w.hanja})`).join('・')}`;card.tw+=` / ${related.map(w=>`${w.tw} ${w.pinyin} / ${w.zhuyin}`).join('・')}`;}});
for(const w of brainstormWords){for(const character of [...new Set([...w.hanja])]){const card=BIGBANG_STUDIO54.characterCards.find(c=>c.character===character);if(!card)continue;const terms=[{language:'ja',term:w.id==='perfect'?'完璧':w.id==='solution'?'解決':'了解',reading:w.id==='perfect'?'かんぺき':w.id==='solution'?'かいけつ':'りょうかい'},{language:'ko',hangul:w.ko,hanja:w.hanja,reading:w.roman},{language:'tw',term:w.tw,reading:w.pinyin}];for(const term of terms){const key=term.language==='ko'?`${term.hangul}|${term.hanja}`:`${term.term}|${term.reading}`;if(!(card.mapTerms||[]).some(t=>(t.language==='ko'?`${t.hangul}|${t.hanja}`:`${t.term}|${t.reading}`)===key))(card.mapTerms|| (card.mapTerms=[])).push(term)}}}
SINO_KOREAN.relatedTrees.push({id:BIGBANG_STUDIO54.id,label:BIGBANG_STUDIO54.name,reason:'자유（自由）が共通語として含まれ、日韓台の漢字語を同じ形式で比較できる。'});
BIGBANG_LAST_DANCE.relatedTrees.push({id:BIGBANG_STUDIO54.id,label:BIGBANG_STUDIO54.name,reason:'BIGBANGのグループ楽曲とT.O.Pのソロ曲を横断して語彙を見比べるコーパス上の関連。'});
BIGBANG_LOSER.relatedTrees.push({id:BIGBANG_STUDIO54.id,label:BIGBANG_STUDIO54.name,reason:'同じBIGBANGの歌詞資料から語彙を抽出したコーパス上の関連。'});
const syncAdds=[
 {ds:BIGBANG_STUDIO54,paths:['brainstorm_20261230_232702_953.md','brainstorm_20261230_232733_192.md','brainstorm_20261230_232931_603.md','brainstorm_20261230_233002_053.md','brainstorm_20261230_233114_145.md','brainstorm_20261230_233406_492.md'],words:[['publicity','宣伝','せんでん','선전','seonjeon','宣傳','xuānchuán','ㄒㄩㄢ ㄔㄨㄢˊ'],['report','報告','ほうこく','보고','bogo','報告','bàogào','ㄅㄠˋ ㄍㄠˋ'],['progress','経過','けいか','경과','gyeonggwa','經過','jīngguò','ㄐㄧㄥ ㄍㄨㄛˋ'],['inevitable','必然','ひつぜん','필연','piryeon','必然','bìrán','ㄅㄧˋ ㄖㄢˊ'],['decision','決断','けつだん','결단','gyeoldan','決斷','juéduàn','ㄐㄩㄝˊ ㄉㄨㄢˋ'],['business','業務','ぎょうむ','업무','eommu','業務','yèwù','ㄧㄝˋ ㄨˋ']]},
 {ds:BIGBANG_LAST_DANCE,paths:['brainstorm_20261230_233449_775.md'],words:[['interval','間隔','かんかく','간격','gangyeok','間隔','jiàngé','ㄐㄧㄢˋ ㄍㄜˊ']]},
 {ds:BIGBANG_LOSER,paths:['brainstorm_20261230_233714_217.md','brainstorm_20261230_233749_473.md','brainstorm_20261230_233955_081.md','brainstorm_20261230_234301_848.md','brainstorm_20261230_234339_542.md','brainstorm_20261230_234402_888.md','brainstorm_20261230_234901_253.md'],words:[['counter','反対','はんたい','반대','bandae','反對','fǎnduì','ㄈㄢˇ ㄉㄨˋ'],['regard','重視','じゅうし','중시','jungsi','重視','zhòngshì','ㄓㄨㄥˋ ㄕˋ'],['purpose','目的','もくてき','목적','mokjeok','目的','mùdì','ㄇㄨˋ ㄉㄧˋ'],['attractive','魅力的','みりょくてき','매력적','maeryeokjeok','魅力的','mèilì','ㄇㄟˋ ㄌㄧˋ'],['general','一般的','いっぱんてき','일반적','ilbanjeok','一般的','yībān de','ㄧˋ ㄅㄢ ㄉㄜ˙'],['objective','客観的','きゃっかんてき','객관적','gaekgwanjeok','客觀的','kèguān de','ㄎㄜˋ ㄍㄨㄢ ㄉㄜ˙'],['monitor','監視','かんし','감시','gamsi','監視','jiānshì','ㄐㄧㄢ ㄕˋ']]},
 {ds:SINO_KOREAN,paths:['brainstorm_20261230_233924_296.md','brainstorm_20261230_234132_697.md'],words:[['loyalty','忠誠心','ちゅうせいしん','충성심','chungseongsim','忠誠心','zhōngchéngxīn','ㄓㄨㄥ ㄔㄥˊ ㄒㄧㄣ'],['suspicion','疑心暗鬼','ぎしんあんき','의심암귀','uisimamgwi','疑心暗鬼','yíxīn’ànguǐ','ㄧˊ ㄒㄧㄣ ㄢˋ ㄍㄨㄟˇ']]}
];
for(const group of syncAdds){const {ds,paths,words}=group;ds.sources.push(...paths.map(p=>`raw/notes/${p}`));ds.branches.push(...words.map(w=>[w[0],`${w[3]}・${w[1]}`]));for(let i=0;i<words.length;i++){const [id,hanja,ja,ko,roman,tw,pinyin,zhuyin]=words[i],y=800+i*58;ds.nodes.push({id:`${id}-auto-root`,label:`${ko}\n${hanja}`,stage:0,y,branch:id,description:`ブレストメモ由来の三言語語彙比較。`,rules:['漢字語比較。直接借用経路・個別の中古中国語再構音は未確認。'],cognates:[hanja]},{id:`${id}-auto-hanja`,label:`${hanja}\n漢字語比較`,stage:1,y,branch:id,description:`${hanja} を比較基準として表示。`,rules:['共有漢字は直接借用経路を意味しない。'],cognates:[hanja]},{id:`${id}-auto-ko`,label:`韓国語【韓国漢字音】\n${ko} ${roman}`,stage:2,y,branch:id,description:`${ko}（${hanja}）。`,rules:[`【韓国漢字音】${roman}。`],cognates:[hanja]},{id:`${id}-auto-ja`,label:`日本語【漢字語】\n${hanja} ${ja}`,stage:3,y,branch:id,description:`${hanja}（${ja}）。`,rules:['語全体の読み。字ごとの音層は個別確認。'],cognates:[hanja]},{id:`${id}-auto-tw`,label:`台湾華語【現代標準音】\n${pinyin} / ${zhuyin}`,stage:4,y,branch:id,description:`${tw}。`,rules:[`台湾華語音 ${pinyin} / ${zhuyin}。`],cognates:[hanja]});ds.edges.push({from:`${id}-auto-root`,to:`${id}-auto-hanja`,label:'語形比較',branch:id},{from:`${id}-auto-hanja`,to:`${id}-auto-ko`,label:'韓国漢字音',branch:id},{from:`${id}-auto-hanja`,to:`${id}-auto-ja`,label:'日本語',branch:id},{from:`${id}-auto-hanja`,to:`${id}-auto-tw`,label:'台湾華語',branch:id});for(const ch of [...new Set([...hanja])]){let c=ds.characterCards.find(x=>x.character===ch);if(!c){c={character:ch,core:'字源・単字のコアイメージは未確認。',ja:'字音分類は語例ごとに確認。',ko:'韓国漢字音は語例を参照。',tw:'台湾華語音は語例を参照。',relatedWords:[],mapTerms:[]};ds.characterCards.push(c)}c.relatedWords=[...new Set([...(c.relatedWords||[]),`${ko} (${hanja})`])];c.mapTerms=c.mapTerms||[];for(const t of [{language:'ja',term:hanja,reading:ja},{language:'ko',hangul:ko,hanja,reading:roman},{language:'tw',term:tw,reading:pinyin}]){const k=t.language==='ko'?`${t.hangul}|${t.hanja}`:`${t.term}|${t.reading}`;if(!c.mapTerms.some(x=>(x.language==='ko'?`${x.hangul}|${x.hanja}`:`${x.term}|${x.reading}`)===k))c.mapTerms.push(t)}}}}
const BIGBANG_FXXKIT_WORDS=[
 {id:'one-time',ko:'일단',hanja:'一旦',roman:'ildan',ja:'一旦',jaReading:'いったん',tw:'一旦',pinyin:'yīdàn',zhuyin:'ㄧ ㄉㄢˋ',meaning:'まず・ひとまず。'},
 {id:'first',ko:'제일',hanja:'第一',roman:'jeil',ja:'第一',jaReading:'だいいち',tw:'第一',pinyin:'dìyī',zhuyin:'ㄉㄧˋ ㄧ',meaning:'第一・最も。'},
 {id:'beginning',ko:'시작',hanja:'始作',roman:'sijak',ja:'開始',jaReading:'かいし',tw:'開始',pinyin:'kāishǐ',zhuyin:'ㄎㄞ ㄕˇ',meaning:'始まり。日本語・台湾華語では通常「開始」。'},
 {id:'request',ko:'부탁',hanja:'付託',roman:'butak',ja:'依頼',jaReading:'いらい',tw:'請求',pinyin:'qǐngqiú',zhuyin:'ㄑㄧㄥˇ ㄑㄧㄡˊ',meaning:'頼み・依頼。日台語は自然な対応語。'},
 {id:'continuous',ko:'연속',hanja:'連續',roman:'yeonsok',ja:'連続',jaReading:'れんぞく',tw:'連續',pinyin:'liánxù',zhuyin:'ㄌㄧㄢˊ ㄒㄩˋ',meaning:'途切れず続くこと。'},
 {id:'woman',ko:'여자',hanja:'女子',roman:'yeoja',ja:'女子',jaReading:'じょし',tw:'女子',pinyin:'nǚzǐ',zhuyin:'ㄋㄩˇ ㄗˇ',meaning:'女性。台湾華語では女性も一般的。'},
 {id:'mood',ko:'분위기',hanja:'雰圍氣',roman:'bunwigi',ja:'雰囲気',jaReading:'ふんいき',tw:'氣氛',pinyin:'qìfēn',zhuyin:'ㄑㄧˋ ㄈㄣ',meaning:'場の感じ・雰囲気。台湾華語の一般的な語は氣氛。'},
 {id:'degree',ko:'정도',hanja:'程度',roman:'jeongdo',ja:'程度',jaReading:'ていど',tw:'程度',pinyin:'chéngdù',zhuyin:'ㄔㄥˊ ㄉㄨˋ',meaning:'度合い。'},
 {id:'adolescence',ko:'사춘기',hanja:'思春期',roman:'sachungi',ja:'思春期',jaReading:'ししゅんき',tw:'思春期',pinyin:'sīchūnqī',zhuyin:'ㄙ ㄔㄨㄣ ㄑㄧ',meaning:'思春期・青春期。'},
 {id:'captive',ko:'포로',hanja:'捕虜',roman:'poro',ja:'捕虜',jaReading:'ほりょ',tw:'俘虜',pinyin:'fúlǔ',zhuyin:'ㄈㄨˊ ㄌㄨˇ',meaning:'戦争などで捕らえられた人。台湾華語では俘虜が一般的。'},
 {id:'man',ko:'남자',hanja:'男子',roman:'namja',ja:'男子',jaReading:'だんし',tw:'男子',pinyin:'nánzǐ',zhuyin:'ㄋㄢˊ ㄗˇ',meaning:'男性。'},
 {id:'anguish',ko:'고민',hanja:'苦悶',roman:'gomin',ja:'苦悶',jaReading:'くもん',tw:'苦悶',pinyin:'kǔmèn',zhuyin:'ㄎㄨˇ ㄇㄣˋ',meaning:'悩み・苦しみ。'},
 {id:'handling',ko:'처리',hanja:'處理',roman:'cheori',ja:'処理',jaReading:'しょり',tw:'處理',pinyin:'chǔlǐ',zhuyin:'ㄔㄨˇ ㄌㄧˇ',meaning:'物事を取り扱い、片づけること。'},
 {id:'rhythm',ko:'장단',hanja:'長短',roman:'jangdan',ja:'長短',jaReading:'ちょうたん',tw:'長短',pinyin:'chángduǎn',zhuyin:'ㄔㄤˊ ㄉㄨㄢˇ',meaning:'長さと短さ。歌詞文脈では調子・リズムの意。'},
 {id:'downfall',ko:'타락',hanja:'墮落',roman:'tarak',ja:'堕落',jaReading:'だらく',tw:'墮落',pinyin:'duòluò',zhuyin:'ㄉㄨㄛˋ ㄌㄨㄛˋ',meaning:'道徳的・社会的に悪い状態へ落ちること。'},
 {id:'vehicle',ko:'차',hanja:'車',roman:'cha',ja:'車',jaReading:'くるま',tw:'車',pinyin:'chē',zhuyin:'ㄔㄜ',meaning:'車・乗り物。歌詞中の短い語形なので文脈依存の可能性あり。'},
 {id:'person-counter',ko:'명',hanja:'名',roman:'myeong',ja:'名',jaReading:'めい',tw:'名',pinyin:'míng',zhuyin:'ㄇㄧㄥˊ',meaning:'人を数える助数詞。歌詞中の短い語形なので文脈依存の可能性あり。'}
];
const BIGBANG_FXXKIT={id:'bigbang-fxxkit-sino-words',group:'kanji',name:'BIGBANG「FXXK IT」：漢字語比較',title:'BIGBANG「에라 모르겠다 (FXXK IT)」から拾った漢字語',subtitle:'歌詞本文は含めず、抽出語彙と三言語の対応語だけを比較。',sources:['raw/articles/BIGBANG – 에라 모르겠다 (FXXK IT) Lyrics ｜ Genius Lyrics (2026_12_30 23：20：03).html','raw/articles/BIGBANG – 에라 모르겠다 (FXXK IT) Lyrics ｜ Genius Lyrics (2026_12_30 23：20：03).txt'],relatedTrees:[],stages:['抽出された漢字語','漢字表記・語義','韓国漢字音','日本語の対応語','台湾華語の対応語'],branches:[['all','すべての語'],...BIGBANG_FXXKIT_WORDS.map(w=>[w.id,`${w.ko}・${w.hanja}`])],notes:'歌詞本文は収録していない。日本語・台湾華語に同じ漢字列の一般語がない場合は、自然な意味対応語を示す。차・명は短い語形のため文脈依存の可能性を注記。字源・個別の中古中国語再構音・語ごとの借用年代は未確認。',references:[['Genius: BIGBANG – 에라 모르겠다 (FXXK IT)','https://genius.com/Bigbang-fxxk-it-lyrics']],
 nodes:BIGBANG_FXXKIT_WORDS.flatMap((w,i)=>{const y=80+i*95;return[{id:`${w.id}-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y,branch:w.id,description:`${w.meaning}`,rules:['漢字語の比較。語ごとの借用年代・直接の伝来経路は未確認。'],cognates:[w.ja,w.tw]},{id:`${w.id}-hanja`,label:`${w.hanja}\n語義・字形比較`,stage:1,y,branch:w.id,description:`韓国語 ${w.ko} に対応する漢字表記 ${w.hanja}。`,rules:['字形共有だけから直接借用を推定しない。'],cognates:[w.meaning]},{id:`${w.id}-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y,branch:w.id,description:`${w.ko} (${w.hanja})。`,rules:[`【韓国漢字音】${w.roman}。`],cognates:[w.hanja]},{id:`${w.id}-ja`,label:`日本語【対応語】\n${w.ja}（${w.jaReading}）`,stage:3,y,branch:w.id,description:`日本語の対応語 ${w.ja}。読み ${w.jaReading}。漢字音の分類は語ごとに確実な根拠を確認できる場合のみ付す。`,rules:['語全体の読みを示す。字音の系統を一律には断定しない。'],cognates:[w.hanja]},{id:`${w.id}-tw`,label:`台湾華語【現代標準音】\n${w.pinyin} / ${w.zhuyin}`,stage:4,y,branch:w.id,description:`台湾華語の対応語 ${w.tw}。`,rules:[`【台湾華語音（現代標準音）】${w.pinyin} / ${w.zhuyin}。`],cognates:[w.hanja]}]}),
 edges:BIGBANG_FXXKIT_WORDS.flatMap(w=>[{from:`${w.id}-root`,to:`${w.id}-hanja`,label:'表記・語義比較',branch:w.id},{from:`${w.id}-hanja`,to:`${w.id}-ko`,label:'韓国漢字音',branch:w.id},{from:`${w.id}-hanja`,to:`${w.id}-ja`,label:'日本語の対応語',branch:w.id},{from:`${w.id}-hanja`,to:`${w.id}-tw`,label:'台湾華語の対応語',branch:w.id}])
};
BIGBANG_FXXKIT.characterCards=[...new Set(BIGBANG_FXXKIT_WORDS.flatMap(w=>[...w.hanja]))].map(character=>{const words=BIGBANG_FXXKIT_WORDS.filter(w=>w.hanja.includes(character));return{character,core:'字源・単字のコアイメージはこの資料だけでは未確認。',ja:`語例: ${words.map(w=>`${w.ja}（${w.jaReading}）`).join('・')}`,ko:`語例: ${words.map(w=>`${w.ko} (${w.hanja})`).join('・')}`,tw:`語例: ${words.map(w=>`${w.tw}（${w.pinyin} / ${w.zhuyin}）`).join('・')}`,relatedWords:words.map(w=>`${w.ko} (${w.hanja})`),mapTerms:[]}});
for(const w of BIGBANG_FXXKIT_WORDS)for(const character of [...new Set([...w.hanja])]){const card=BIGBANG_FXXKIT.characterCards.find(c=>c.character===character);if(card)card.mapTerms.push({language:'ja',term:w.ja,reading:w.jaReading},{language:'ko',hangul:w.ko,hanja:w.hanja,reading:w.roman},{language:'tw',term:w.tw,reading:w.pinyin});}
for(const ds of [BIGBANG_LOSER,BIGBANG_LAST_DANCE,BIGBANG_STUDIO54])ds.relatedTrees.push({id:BIGBANG_FXXKIT.id,label:BIGBANG_FXXKIT.name,reason:'同じBIGBANG関連の歌詞資料から抽出した漢字語を横断比較するため。'});
BIGBANG_FXXKIT.relatedTrees.push({id:BIGBANG_LOSER.id,label:BIGBANG_LOSER.name,reason:'同じBIGBANGの歌詞資料から抽出した語彙コーパス。'},{id:BIGBANG_LAST_DANCE.id,label:BIGBANG_LAST_DANCE.name,reason:'同じBIGBANGの歌詞資料から抽出した語彙コーパス。'},{id:BIGBANG_STUDIO54.id,label:BIGBANG_STUDIO54.name,reason:'BIGBANG関連の歌詞資料を横断して語彙を見比べるコーパス上の関連。'});
DATASETS.push(BIGBANG_FXXKIT);
DATASETS.push(BIGBANG_STUDIO54);
const PRACTICE_IMAGE_KEYWORDS={
 'desire-fill':'ambition,feast','memory-recall':'memory,photograph','memory-forget':'nostalgia,portrait','freedom-enjoy':'freedom,road',
 'responsibility-take':'teamwork,leadership','repeat-direct':'practice,notebook','regret-remain':'reflection,sunset',
 'happiness-feel':'happy,sunset','moment-pass':'moment,clock','reason-ask':'conversation,coffee',
 'freedom-get':'freedom,road','problem-solve':'teamwork,meeting','perfection-seek':'luxury,feast',
 'start-direct':'sunrise,journey','request-do':'friends,cafe','mood-good':'cafe,coffee',
 'adolescence-go-through':'teenagers,school','worry-many':'thoughtful,window','ride-car':'roadtrip,car',
 'ask-woman':'conversation,friends','degree-reach':'mountain,achievement','handle-process':'office,workflow','person-count':'friends,meeting'
};
const practice=(id,word,hanja,meaning,noun,particleGroup,particle,predicate,explanation,base,polite,past,adnominal,quizPrompt,quizAnswer,scenario)=>({id,word,hanja,meaning,pattern:{noun,particleGroup,particle,predicate},explanation,forms:{base,polite,past,adnominal},quiz:{prompt:quizPrompt,answer:quizAnswer},scenario,imageKeywords:PRACTICE_IMAGE_KEYWORDS[id]||'daily life,people'});
const COLLLOCATION_SETS={
 'sino-korean-lyrics':[
  practice('desire-fill','욕심','欲心','欲・望み','욕심','을/를','을','채우다','욕심はパッチムで終わるので目的格助詞は 을。','욕심을 채우다','채워요','채웠어요','채우지 못할 욕심','오늘은 욕심을 ___ .','채워요','欲張りな気持ちや目標について、韓国語で一文を書きます。'),
  practice('memory-recall','기억','記憶','記憶','기억','을/를','을','떠올리다','기억はパッチムで終わるため 을 を付けます。','기억을 떠올리다','떠올려요','떠올렸어요','떠올린 기억','그때의 일을 다시 ___ .','떠올려요','思い出した出来事について韓国語で一文を書きます。'),
  practice('memory-forget','기억','記憶','記憶','기억','이/가','이','나다','기억이 나다 は「思い出される・覚えている」という自然な表現です。','기억이 나다','기억나요','기억났어요','기억나는 장면','그 사람 이름이 ___ .','기억나요','覚えている人や場所について韓国語で一文を書きます。'),
  practice('freedom-enjoy','자유','自由','自由','자유','을/를','를','누리다','자유は母音で終わるので 를。누리다 は権利や自由を享受する意です。','자유를 누리다','누려요','누렸어요','누리는 자유','사람들은 자유를 ___ .','누려요','自分が大切にする自由について韓国語で一文を書きます。')
 ],
 'bigbang-loser-sino-words':[
  practice('responsibility-take','책임','責任','責任','책임','을/를','을','지다','책임을 지다 は「責任を負う」。지다 の丁寧形は 져요 です。','책임을 지다','져요','졌어요','책임지는 사람','맡은 일에 책임을 ___ .','져요','自分が引き受けた役割について韓国語で一文を書きます。'),
  practice('repeat-direct','반복','反復','繰り返し','반복','助詞なし','なし','하다','반복하다 は名詞 반복 に 하다 が直接つく形です。','반복하다','반복해요','반복했어요','반복하는 연습','같은 문장을 ___ .','반복해요','練習で繰り返していることを韓国語で一文を書きます。'),
  practice('regret-remain','후회','後悔','後悔','후회','이/가','가','남다','후회は母音で終わるので主格助詞 가。후회가 남다 は「後悔が残る」。','후회가 남다','남아요','남았어요','후회가 남는 선택','마음에 후회가 ___ .','남아요','後悔のない選択について韓国語で一文を書きます。')
 ],
 'bigbang-last-dance-sino-words':[
  practice('happiness-feel','행복','幸福','幸福・幸せ','행복','을/를','을','느끼다','행복はパッチムで終わるため 을。느끼다 は感情を感じる意です。','행복을 느끼다','느껴요','느꼈어요','느끼는 행복','작은 일에도 행복을 ___ .','느껴요','幸せを感じた小さな出来事を韓国語で書きます。'),
  practice('moment-pass','순간','瞬間','瞬間','순간','이/가','이','지나가다','순간はパッチムで終わるので 이。순간이 지나가다 は「瞬間が過ぎる」。','순간이 지나가다','지나가요','지나갔어요','지나가는 순간','즐거운 순간이 빨리 ___ .','지나가요','あっという間に過ぎた時間について韓国語で一文を書きます。'),
  practice('reason-ask','이유','理由','理由','이유','을/를','를','묻다','이유は母音で終わるため 목적격 조사 는 를。이유를 묻다 は「理由を尋ねる」。','이유를 묻다','물어요','물었어요','이유를 묻는 질문','친구에게 이유를 ___ .','물어요','誰かに理由を聞いた場面を韓国語で一文にします。')
 ],
 'bigbang-studio54-sino-words':[
  practice('freedom-get','자유','自由','自由','자유','을/를','를','얻다','자유は母音で終わるため 를。자유를 얻다 は「自由を得る」。','자유를 얻다','얻어요','얻었어요','자유를 얻은 사람','새로운 기회를 통해 자유를 ___ .','얻어요','自由を得るためにしたことを韓国語で書きます。'),
  practice('problem-solve','해결','解決','解決','문제','을/를','를','해결하다','문제は母音で終わるので 를。해결하다 は「解決する」。','문제를 해결하다','해결해요','해결했어요','해결한 문제','우리는 문제를 ___ .','해결해요','最近解決したことを韓国語で一文にします。'),
  practice('perfection-seek','완벽','完璧','完全・完璧','완벽','을/를','을','추구하다','완벽はパッチムで終わるため 을。완벽을 추구하다 は「完璧を追い求める」。','완벽을 추구하다','추구해요','추구했어요','완벽을 추구하는 태도','모든 사람이 완벽을 ___ 것은 아니에요.','추구하는','完璧さと自分らしさについて韓国語で書きます。')
 ],
 'bigbang-fxxkit-sino-words':[
  practice('start-direct','시작','始作','始まり・開始','시작','助詞なし','なし','하다','시작하다 は名詞 시작 に 하다 が直接つく形です。','시작하다','시작해요','시작했어요','시작하는 순간','새로운 일을 ___ .','시작해요','新しく始めたいことを韓国語で一文にします。'),
  practice('request-do','부탁','付託','頼み・依頼','부탁','을/를','을','하다','부탁은パッチムで終わるので 을。부탁을 하다 は「頼みごとをする」。','부탁을 하다','부탁해요','부탁했어요','부탁할 일','친구에게 작은 부탁을 ___ .','해요','誰かに頼みたいことを韓国語で丁寧に書きます。'),
  practice('mood-good','분위기','雰圍氣','雰囲気','분위기','이/가','가','좋다','분위기は母音で終わるため 주격 조사 가。분위기가 좋다 は「雰囲気がよい」。','분위기가 좋다','좋아요','좋았어요','분위기가 좋은 곳','이 카페는 분위기가 ___ .','좋아요','好きな場所の雰囲気を韓国語で説明します。'),
  practice('adolescence-go-through','사춘기','思春期','思春期','사춘기','을/를','를','겪다','사춘기は母音で終わるので 를。사춘기를 겪다 は「思春期を経験する」。','사춘기를 겪다','겪어요','겪었어요','사춘기를 겪는 아이','많은 사람이 사춘기를 ___ .','겪어요','成長しながら学んだことを韓国語で書きます。'),
  practice('worry-many','고민','苦悶','悩み','고민','이/가','이','많다','고민はパッチムで終わるため 이。고민이 많다 は「悩みが多い」。','고민이 많다','많아요','많았어요','고민이 많은 사람','요즘 고민이 ___ .','많아요','最近考えていることを韓国語で一文にします。'),
  practice('ride-car','차','車','車・乗り物','차','을/를','를','타다','차は母音で終わるため 를。차를 타다 は「車に乗る」。','차를 타다','타요','탔어요','차를 타는 사람','우리는 버스 대신 차를 ___ .','타요','移動するときに使う乗り物について韓国語で書きます。'),
  practice('ask-woman','여자','女子','女性・女子','여자','에/에게','에게','말하다','여자は人を表す名詞。相手・到達点には 에게 を使います。','여자에게 말하다','말해요','말했어요','여자에게 하는 말','그는 여자에게 먼저 ___ .','말해요','誰かに伝えたい言葉を韓国語で書きます。'),
  practice('degree-reach','정도','程度','程度・度合い','정도','에/에게','에','이르다','정도에 이르다 は「その程度に達する」。場所・基準点を表す 에 を使います。','그 정도에 이르다','이르러요','이르렀어요','그 정도에 이른 변화','상황이 예상한 정도에 ___ .','이르렀어요','自分が達成したことを韓国語で表します。'),
  practice('handle-process','처리','處理','処理','처리','을/를','를','하다','처리は母音で終わるため 를。처리를 하다 は「処理をする」。','처리를 하다','처리해요','처리했어요','처리할 일','오늘 안에 이 일을 ___ .','처리해요','今日片づけたい用事を韓国語で書きます。'),
  practice('person-count','명','名','人を数える助数詞','두 명','이/가','이','오다','두 명は「二人」。名詞句 두 명 の後ろはパッチムで終わるため 이。','두 명이 오다','와요','왔어요','먼저 온 두 명','약속 장소에 두 명이 ___ .','왔어요','人と会った場面を韓国語で一文にします。')
 ]
};
for(const [datasetId,items] of Object.entries(COLLLOCATION_SETS)){const dataset=DATASETS.find(item=>item.id===datasetId);if(dataset)dataset.collocations=items.map(item=>({...item,id:`${datasetId}:${item.id}`,datasetId,datasetName:dataset.name}));}
let COLLOCATIONS=DATASETS.flatMap(dataset=>dataset.collocations||[]);
const brainstormSync=[
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20261231_091351_507.md',id:'overwhelming',hanja:'圧倒的',ko:'압도적',roman:'apdojeok',ja:'圧倒的',jr:'あっとうてき',tw:'壓倒性',py:'yādǎoxìng',zh:'ㄧㄚ ㄉㄠˇ ㄒㄧㄥˋ',meaning:'圧倒するほどの程度・性質。台湾華語では壓倒性が自然な対応語。'},
{ds:SINO_KOREAN,path:'raw/notes/brainstorm_20261231_091413_114.md',id:'moral-heart',hanja:'道德心',ko:'도덕심',roman:'dodeoksim',ja:'道徳心',jr:'どうとくしん',tw:'道德心',py:'dàodéxīn',zh:'ㄉㄠˋ ㄉㄜˊ ㄒㄧㄣ',meaning:'道徳を重んじる心。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20261231_205658_251.md',id:'effort',hanja:'努力',ko:'노력',roman:'noryeok',ja:'努力',jr:'どりょく',tw:'努力',py:'nǔlì',zh:'ㄋㄨˇ ㄌㄧˋ',meaning:'目的のため力を尽くすこと。'},
{ds:HANZI,path:'raw/notes/brainstorm_20261231_205749_598.md',id:'unexpected',hanja:'意外',ko:'의외',roman:'uioe',ja:'意外',jr:'いがい',tw:'意外',py:'yìwài',zh:'ㄧˋ ㄨㄞˋ',meaning:'予想と異なること。'},
{ds:HANZI,path:'raw/notes/brainstorm_20261231_205803_461.md',id:'except',hanja:'以外',ko:'이외',roman:'ioe',ja:'以外',jr:'いがい',tw:'以外',py:'yǐwài',zh:'ㄧˇ ㄨㄞˋ',meaning:'ある範囲を除いた残り・それよりほか。'},
{ds:BIGBANG_FXXKIT,path:'raw/notes/brainstorm_20261231_205910_010.md',id:'parking',hanja:'駐車場',ko:'주차장',roman:'juchajang',ja:'駐車場',jr:'ちゅうしゃじょう',tw:'停車場',py:'tíngchēchǎng',zh:'ㄊㄧㄥˊ ㄔㄜ ㄔㄤˇ',meaning:'自動車を止めておく場所。台湾華語で一般的な対応語は停車場。'},
{ds:BIGBANG_LAST_DANCE,path:'raw/notes/brainstorm_20261231_210410_846.md',id:'commemoration',hanja:'記念',ko:'기념',roman:'ginyeom',ja:'記念',jr:'きねん',tw:'紀念',py:'jìniàn',zh:'ㄐㄧˋ ㄋㄧㄢˋ',meaning:'記憶にとどめること・記念すること。台湾では紀念が一般的。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20261231_210537_557.md',id:'eating-completely',hanja:'完食',ko:'완식',roman:'wansik',ja:'完食',jr:'かんしょく',tw:'完食',py:'wánshí',zh:'ㄨㄢˊ ㄕˊ',meaning:'出された食事を残さず食べること。韓国語 완식 は語彙として確認できるが日常では 다 먹다 も自然。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20261231_211457_551.md',id:'enterprise',hanja:'企業',ko:'기업',roman:'gieop',ja:'企業',jr:'きぎょう',tw:'企業',py:'qǐyè',zh:'ㄑㄧˇ ㄧㄝˋ',meaning:'営利活動を行う組織・事業体。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20261231_212005_518.md',id:'recovery',hanja:'回復',ko:'회복',roman:'hoebok',ja:'回復',jr:'かいふく',tw:'恢復',py:'huīfù',zh:'ㄏㄨㄟ ㄈㄨˋ',meaning:'元の状態に戻ること。台湾では恢復が標準的な表記。'},
{ds:BIGBANG_LAST_DANCE,path:'raw/notes/brainstorm_20261231_212500_391.md',id:'cooking',hanja:'調理',ko:'조리',roman:'jori',ja:'調理',jr:'ちょうり',tw:'調理',py:'tiáolǐ',zh:'ㄊㄧㄠˊ ㄌㄧˇ',meaning:'食材を料理すること。'},
{ds:BIGBANG_LAST_DANCE,path:'raw/notes/brainstorm_20261231_213430_043.md',id:'simultaneous',hanja:'同時',ko:'동시',roman:'dongsi',ja:'同時',jr:'どうじ',tw:'同時',py:'tóngshí',zh:'ㄊㄨㄥˊ ㄕˊ',meaning:'二つ以上のことが同じ時に起こること。'},
{ds:BIGBANG_LAST_DANCE,path:'raw/notes/brainstorm_20261231_213815_758.md',id:'world',hanja:'世界',ko:'세계',roman:'segye',ja:'世界',jr:'せかい',tw:'世界',py:'shìjiè',zh:'ㄕˋ ㄐㄧㄝˋ',meaning:'地球上の社会・全体。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20261231_213933_310.md',id:'revenge',hanja:'復讐',ko:'복수',roman:'boksu',ja:'復讐',jr:'ふくしゅう',tw:'復仇',py:'fùchóu',zh:'ㄈㄨˋ ㄔㄡˊ',meaning:'受けた害に報いようとすること。台湾華語では復仇。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20261231_214300_880.md',id:'preferential',hanja:'優先的',ko:'우선적',roman:'useonjeok',ja:'優先的',jr:'ゆうせんてき',tw:'優先的',py:'yōuxiānde',zh:'ㄧㄡ ㄒㄧㄢ ㄉㄜ˙',meaning:'他より先に扱う性質・様子。'}
];
for(const w of brainstormSync){const d=w.ds;d.sources=d.sources||[];if(!d.sources.includes(w.path))d.sources.push(w.path);d.branches=d.branches||[];d.branches.push([w.id,`${w.ko}・${w.hanja}`]);d.nodes=d.nodes||[];d.edges=d.edges||[];const y=900+d.branches.length*70;for(const n of [{id:`${w.id}-sync-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y,branch:w.id,description:w.meaning,rules:['語彙比較。直接借用経路・個別の中古中国語再構音は未確認。'],cognates:[w.ja,w.tw]},{id:`${w.id}-sync-hanja`,label:`${w.hanja}\n漢字語・意味`,stage:1,y,branch:w.id,description:`${w.meaning} 字源は未確認。`,rules:['共有漢字は直接借用経路を意味しない。'],cognates:[w.hanja]},{id:`${w.id}-sync-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y,branch:w.id,description:`${w.ko}（${w.hanja}）。`,rules:[`【韓国漢字音】${w.roman}。`],cognates:[w.hanja]},{id:`${w.id}-sync-ja`,label:`日本語【漢字語】\n${w.ja} ${w.jr}`,stage:3,y,branch:w.id,description:`${w.ja}（${w.jr}）。字ごとの音層を一律には断定しない。`,rules:['熟語例としての語全体の読み。'],cognates:[w.hanja]},{id:`${w.id}-sync-tw`,label:`台湾華語【現代標準音】\n${w.py} / ${w.zh}`,stage:4,y,branch:w.id,description:`${w.tw}。`,rules:[`【台湾華語音（現代標準音）】${w.py} / ${w.zh}。`],cognates:[w.hanja]}])d.nodes.push(n);d.edges.push({from:`${w.id}-sync-root`,to:`${w.id}-sync-hanja`,label:'語形・意味',branch:w.id},{from:`${w.id}-sync-hanja`,to:`${w.id}-sync-ko`,label:'韓国漢字音',branch:w.id},{from:`${w.id}-sync-hanja`,to:`${w.id}-sync-ja`,label:'日本語',branch:w.id},{from:`${w.id}-sync-hanja`,to:`${w.id}-sync-tw`,label:'台湾華語',branch:w.id});d.characterCards=d.characterCards||[];for(const ch of [...new Set([...w.hanja])]){let c=d.characterCards.find(x=>x.character===ch);if(!c){c={character:ch,core:'字源と単字のコアイメージは未確認。',ja:'字音分類は語例ごとに確認。',ko:'韓国漢字音は語例を参照。',tw:'台湾華語音は語例を参照。',relatedWords:[],mapTerms:[]};d.characterCards.push(c)}c.relatedWords=[...new Set([...(c.relatedWords||[]),`${w.ko} (${w.hanja})`])];c.mapTerms=c.mapTerms||[];for(const t of [{language:'ja',term:w.ja,reading:w.jr},{language:'ko',hangul:w.ko,hanja:w.hanja,reading:w.roman},{language:'tw',term:w.tw,reading:w.py}]){const k=t.language==='ko'?`${t.hangul}|${t.hanja}`:`${t.term}|${t.reading}`;if(!c.mapTerms.some(x=>(x.language==='ko'?`${x.hangul}|${x.hanja}`:`${x.term}|${x.reading}`)===k))c.mapTerms.push(t)}}d.collocations=d.collocations||[];}
const brainstormPracticeRows=[
['overwhelming','압도적 승리','을/를','을','거두다','압도적 승리를 거두다','압도적 승리를 거둬요','압도적 승리를 거뒀어요','압도적 승리를 거둔 팀','우리 팀은 큰 점수 차로 ___ .','압도적 승리를 거뒀어요','기억에 남는 승리나 성과를 써 보세요.','stadium victory team'],
['moral-heart','도덕심','이/가','이','강하다','도덕심이 강하다','도덕심이 강해요','도덕심이 강했어요','도덕심이 강한 사람','그 사람은 ___ .','도덕심이 강해요','정직하게 행동한 경험을 써 보세요.','honest person classroom'],
['effort','노력','을/를','을','기울이다','노력을 기울이다','노력을 기울여요','노력을 기울였어요','노력을 기울인 목표','시험을 위해 많은 ___ .','노력을 기울였어요','노력해서 이룬 목표를 써 보세요.','studying desk notebook'],
['unexpected','의외의 결과','이/가','가','나오다','의외의 결과가 나오다','의외의 결과가 나와요','의외의 결과가 나왔어요','의외의 결과가 나온 경기','경기에서 ___ .','의외의 결과가 나왔어요','예상과 달랐던 결과를 써 보세요.','sports scoreboard surprise'],
['except','이외의 선택','이/가','이','있다','이외의 선택이 있다','이외의 선택이 있어요','이외의 선택이 있었어요','이외의 선택이 있는 방법','이 방법 ___ ?','이외의 선택이 있어요','두 가지 이상의 방법을 비교해 써 보세요.','planning choices notebook'],
['parking','주차장','에','에','차를 세우다','주차장에 차를 세우다','주차장에 차를 세워요','주차장에 차를 세웠어요','주차장에 세운 차','건물 뒤 ___ .','주차장에 차를 세웠어요','목적지에 도착한 상황을 써 보세요.','parking garage car'],
['commemoration','기념하다','을/를','을','기념하다','기념일을 기념하다','기념일을 기념해요','기념일을 기념했어요','기념일을 기념하는 행사','오늘은 가족과 기념일을 ___ .','기념했어요','기억하고 싶은 기념일을 써 보세요.','family celebration cake'],
['eating-completely','음식을 완식하다','을/를','을','완식하다','음식을 완식하다','음식을 완식해요','음식을 완식했어요','완식한 음식','배가 고파서 음식을 ___ .','완식했어요','맛있게 먹은 음식에 관해 써 보세요.','meal restaurant food'],
['enterprise','기업','이/가','이','성장하다','기업이 성장하다','기업이 성장해요','기업이 성장했어요','성장한 기업','새로운 ___ .','기업이 성장했어요','성장하는 회사에 관해 써 보세요.','office business team'],
['recovery','회복','이/가','이','빠르다','회복이 빠르다','회복이 빨라요','회복이 빨랐어요','회복이 빠른 사람','충분히 쉬어서 ___ .','회복이 빨랐어요','휴식 뒤 컨디션이 나아진 경험을 써 보세요.','rest recovery health'],
['cooking','음식을 조리하다','을/를','을','조리하다','음식을 조리하다','음식을 조리해요','음식을 조리했어요','조리한 음식','저녁에 가족을 위해 음식을 ___ .','조리했어요','직접 만든 음식과 방법을 써 보세요.','cooking kitchen vegetables'],
['simultaneous','동시에 일어나다','이/가','가','일어나다','동시에 일어나다','동시에 일어나요','동시에 일어났어요','동시에 일어난 사건','두 일이 ___ .','동시에 일어났어요','같은 시간에 일어난 일을 써 보세요.','clock busy street'],
['world','세계','를','를','여행하다','세계를 여행하다','세계를 여행해요','세계를 여행했어요','여행하고 싶은 세계','언젠가 ___ .','세계를 여행하고 싶어요','가 보고 싶은 나라와 이유를 써 보세요.','travel map airplane'],
['revenge','복수','를','를','꿈꾸다','복수를 꿈꾸다','복수를 꿈꿔요','복수를 꿈꿨어요','복수를 꿈꾸는 인물','소설 속 주인공은 ___ .','복수를 꿈꿔요','작품 속 인물의 선택을 설명해 보세요.','novel reading dramatic'],
['preferential','우선적으로 처리하다','을/를','을','처리하다','일을 우선적으로 처리하다','일을 우선적으로 처리해요','일을 우선적으로 처리했어요','우선적으로 처리한 업무','급한 ___ .','일을 우선적으로 처리했어요','할 일을 순서대로 정한 경험을 써 보세요.','planner office tasks']
];
for(const row of brainstormPracticeRows){const [id,noun,pg,particle,predicate,base,polite,past,adnominal,prompt,answer,scenario,imageKeywords]=row;PRACTICE_IMAGE_KEYWORDS[`brainstorm-${id}`]=imageKeywords;const w=brainstormSync.find(item=>item.id===id);if(!w)continue;w.ds.collocations.push(practice(`brainstorm-${id}`,w.ko,w.hanja,w.meaning,noun,pg,particle,predicate,`${w.ko} を使う自然な連語・活用例。`,base,polite,past,adnominal,prompt,answer,scenario));}
COLLOCATIONS=DATASETS.flatMap(dataset=>dataset.collocations||[]);
// Fill placeholder character cards consistently, including cards assembled by later sync additions.
const CHARACTER_CARD_COMPLETIONS={
 '意':{core:'【形声】心が意味要素、音が音符。心に思い描く内容・考えを表す。',ja:'【漢音】イ（意見・意味・意識）',ko:'의 (ui)（의견 [意見]・의미 [意味]・의식 [意識]）',tw:'yì / ㄧˋ（意見 yìjiàn・意義 yìyì）'},
 '以':{core:'【会意】古文字は道具を手にする形と解され、「用いる・もって」の意へ展開した。',ja:'【漢音】イ（以上・以後・以外）',ko:'이 (i)（이상 [以上]・이후 [以後]・이외 [以外]）',tw:'yǐ / ㄧˇ（以上 yǐshàng・以後 yǐhòu）'},
 '忠':{core:'【形声】心が意味要素、中が音符。心を尽くし、まごころを保つ意。',ja:'【漢音】チュウ（忠告・忠実・忠誠）',ko:'충 (chung)（충성 [忠誠]・충실 [忠實]）',tw:'zhōng / ㄓㄨㄥ（忠誠 zhōngchéng・忠實 zhōngshí）'},
 '誠':{core:'【形声】言が意味要素、成が音符。言行に偽りがない、まことの意。',ja:'【漢音】セイ（誠実・誠意・忠誠）',ko:'성 (seong)（성실 [誠實]・충성 [忠誠]）',tw:'chéng / ㄔㄥˊ（誠實 chéngshí・忠誠 zhōngchéng）'},
 '疑':{core:'【形声】矢が音符、匕・止などを含む古い字形。進むか迷う状態から、うたがう意。',ja:'【漢音】ギ（疑問・疑惑・疑念）',ko:'의 (ui)（의문 [疑問]・의심 [疑心]）',tw:'yí / ㄧˊ（疑問 yíwèn・懷疑 huáiyí）'},
 '暗':{core:'【形声】日が意味要素、音が音符。光が届かず、見えにくい状態を表す。',ja:'【漢音】アン（暗示・暗闇・暗黒）',ko:'암 (am)（암시 [暗示]・암흑 [暗黑]）',tw:'àn / ㄢˋ（暗示 ànshì・黑暗 hēiàn）'},
 '鬼':{core:'【象形】頭部の大きな霊的存在をかたどる。死者の霊・人知を超えたものの意。',ja:'【漢音】キ（鬼神・餓鬼・鬼気）',ko:'귀 (gwi)（귀신 [鬼神]・아귀 [餓鬼]）',tw:'guǐ / ㄍㄨㄟˇ（鬼神 guǐshén・魔鬼 móguǐ）'},
 '道':{core:'【会意】首と辵（進む足どり）を合わせ、進む道筋・みちを表す。',ja:'【呉音】ドウ／【漢音】トウ（道理・道路・道徳）',ko:'도 (do)（도리 [道理]・도로 [道路]・도덕 [道德]）',tw:'dào / ㄉㄠˋ（道路 dàolù・道德 dàodé）'},
 '德':{core:'【形声】彳が意味要素、悳が音符。人の行いを正しく導く徳・品性の意。',ja:'【漢音】トク（道徳・徳行・徳義）',ko:'덕 (deok)（도덕 [道德]・덕행 [德行]）',tw:'dé / ㄉㄜˊ（道德 dàodé・品德 pǐndé）'},
 '対':{core:'【会意】旧字「對」は向かい合うものと手の形を含み、相対する意。',ja:'【漢音】タイ（対立・対応・対照）',ko:'대 (dae)（대립 [對立]・대응 [對應]）',tw:'duì / ㄉㄨㄟˋ（對立 duìlì・對應 duìyìng）'},
 '重':{core:'【会意】重い物を人が背負う姿に由来するという説。おもい・かさなる意。',ja:'【呉音】ジュウ（重複・重力）／【漢音】チョウ（重要・貴重）',ko:'중 (jung)（중요 [重要]・중복 [重複]）',tw:'zhòng / ㄓㄨㄥˋ（重要 zhòngyào・重力 zhònglì）；chóng / ㄔㄨㄥˊ（重複 chóngfù）'},
 '目':{core:'【象形】人の目を縦向きに描いた形。見る器官から、項目・見出しの意へ広がる。',ja:'【呉音】モク／【漢音】ボク（目的・目録・面目）',ko:'목 (mok)（목적 [目的]・목록 [目錄]）',tw:'mù / ㄇㄨˋ（目的 mùdì・目錄 mùlù）'},
 '魅':{core:'【形声】鬼が意味要素、未が音符。人を惑わせる霊的な力・人を引きつける力。',ja:'【漢音】ミ（魅力・魅惑）',ko:'매 (mae)（매력 [魅力]・매혹 [魅惑]）',tw:'mèi / ㄇㄟˋ（魅力 mèilì・魅惑 mèihuò）'},
 '力':{core:'【象形】腕の筋肉、または農具のすきをかたどるとされ、ちからを表す。',ja:'【呉音】リキ／【漢音】リョク（努力・能力・権力）',ko:'력 (ryeok／語頭では역 yeok)（노력 [努力]・능력 [能力]）',tw:'lì / ㄌㄧˋ（努力 nǔlì・能力 nénglì）'},
 '一':{core:'【指事】一本の横線でひとつ・ひとまとまりを示す。',ja:'【呉音】イチ／【漢音】イツ（一般・一部・統一）',ko:'일 (il)（일반 [一般]・일부 [一部]）',tw:'yī / ㄧ（一部 yībù・一般 yībān）'},
 '般':{core:'【形声】舟が意味要素、殳が音符とされる。めぐる・種類・ひとわたりの意。',ja:'【漢音】ハン（一般・全般・諸般）',ko:'반 (ban)（일반 [一般]・전반 [全般]）',tw:'bān / ㄅㄢ（一般 yībān・全般 quánbān）'},
 '客':{core:'【形声】宀が意味要素、各が音符。家を訪れる人から、訪問者・客の意。',ja:'【呉音】キャク／【漢音】カク（客観・客室・乗客）',ko:'객 (gaek)（객관 [客觀]・승객 [乘客]）',tw:'kè / ㄎㄜˋ（客觀 kèguān・乘客 chéngkè）'},
 '観':{core:'【形声】見が意味要素、雚が音符。よく見て、様子や考えをとらえる意。',ja:'【漢音】カン（観察・観点・客観）',ko:'관 (gwan)（관찰 [觀察]・객관 [客觀]）',tw:'guān / ㄍㄨㄢ（觀察 guānchá・客觀 kèguān）'},
 '監':{core:'【会意】人が器（皿）をのぞき込む形に由来し、見張る・取り締まる意。',ja:'【漢音】カン（監督・監視・監査）',ko:'감 (gam)（감독 [監督]・감시 [監視]）',tw:'jiān / ㄐㄧㄢ（監督 jiāndū・監視 jiānshì）'},
 '圧':{core:'【形声】旧字「壓」は土が意味要素、厭が音符。上から押さえつける意。',ja:'【漢音】アツ（圧力・圧倒・気圧）',ko:'압 (ap)（압도 [壓倒]・압력 [壓力]）',tw:'yā / ㄧㄚ（壓力 yālì・壓倒 yādǎo）'},
 '倒':{core:'【形声】人が意味要素、到が音符。人や物がたおれる・ひっくり返る意。',ja:'【漢音】トウ（圧倒・倒産・転倒）',ko:'도 (do)（압도 [壓倒]・타도 [打倒]）',tw:'dǎo / ㄉㄠˇ（倒閉 dǎobì・打倒 dǎdǎo）'},
 '努':{core:'【形声】力が意味要素、奴が音符。力を尽くして励む意。',ja:'【漢音】ド（努力・努める）',ko:'노 (no)（노력 [努力]・분노 [憤怒]）',tw:'nǔ / ㄋㄨˇ（努力 nǔlì・努勁 nǔjìn）'},
 '回':{core:'【象形】ものが巡る・渦を巻く形をかたどり、めぐる・かえる意。',ja:'【漢音】カイ（回答・回数・回転）',ko:'회 (hoe)（회답 [回答]・회전 [回轉]）',tw:'huí / ㄏㄨㄟˊ（回答 huídá・回來 huílái）'},
 '讐':{core:'【形声】言が意味要素、雔が音符。言葉で応酬する意から、あだ・敵の意。',ja:'【漢音】シュウ（復讐・敵讐）',ko:'수 (su)（원수 [怨讐]・복수 [復讐]）',tw:'chóu / ㄔㄡˊ（讐は異体的な表記。現代語では仇 chóu・報仇 bàochóu が一般的）'},
 '優':{core:'【形声】人が意味要素、憂が音符。ゆとり・すぐれた性質を表す。',ja:'【漢音】ユウ（優先・優秀・俳優）',ko:'우 (u)（우선 [優先]・우수 [優秀]）',tw:'yōu / ㄧㄡ（優先 yōuxiān・優秀 yōuxiù）'},
 '先':{core:'【会意】人と足どりを表す形から、人より前へ進む・さきの意。',ja:'【漢音】セン（先行・先生・先輩）',ko:'선 (seon)（선행 [先行]・선생 [先生]）',tw:'xiān / ㄒㄧㄢ（先行 xiānxíng・先生 xiānsheng）'},
 '隔':{core:'【形声】阜（境・地形）が意味要素、鬲が音符。間にさえぎるものがある意。',ja:'【漢音】カク（隔離・隔日・間隔）',ko:'격 (gyeok)（격리 [隔離]・간격 [間隔]）',tw:'gé / ㄍㄜˊ（隔離 gélí・間隔 jiàngé）'},
 '念':{core:'【形声】心が意味要素、今が音符。心にとどめて思う・思いの意。',ja:'【漢音】ネン（念願・記念・理念）',ko:'념 (nyeom／語頭では염 yeom)（기념 [記念]・염두 [念頭]）',tw:'niàn / ㄋㄧㄢˋ（紀念 jìniàn・念頭 niàntóu）'},
 '調':{core:'【形声】言が意味要素、周が音符。整える・しらべる・音や状態の具合の意。',ja:'【漢音】チョウ（調査・調整）／【呉音】ジョウ（調度）',ko:'조 (jo)（조사 [調査]・조정 [調整]）',tw:'tiáo / ㄊㄧㄠˊ（調整 tiáozhěng）；diào / ㄉㄧㄠˋ（調查 diàochá）'},
 '同':{core:'【会意】複数のものが一つの場所・まとまりを共有する形から、おなじの意。',ja:'【漢音】ドウ（同意・同時・共同）',ko:'동 (dong)（동의 [同意]・동시 [同時]）',tw:'tóng / ㄊㄨㄥˊ（同意 tóngyì・同時 tóngshí）'},
 '界':{core:'【形声】田が意味要素、介が音符。土地の境目から、範囲・社会の意。',ja:'【漢音】カイ（世界・境界・業界）',ko:'계 (gye)（세계 [世界]・경계 [境界]）',tw:'jiè / ㄐㄧㄝˋ（世界 shìjiè・境界 jìngjiè）'},
 '駐':{core:'【形声】馬が意味要素、主が音符。馬をとどめることから、一定の場所にとどまる意。',ja:'【漢音】チュウ（駐車・駐在・駐留）',ko:'주 (ju)（주차 [駐車]・주재 [駐在]）',tw:'zhù / ㄓㄨˋ（駐車 zhùchē・駐地 zhùdì）'},
 '場':{core:'【形声】土が意味要素、昜が音符。平らな土地・人が集まる所の意。',ja:'【呉音】ジョウ／【漢音】チョウ（場所・市場・牧場）',ko:'장 (jang)（장소 [場所]・시장 [市場]）',tw:'chǎng / ㄔㄤˇ（場所 chǎngsuǒ・市場 shìchǎng）'},
 '伝':{core:'【形声】旧字「傳」は人が意味要素、專が音符。人から人へ伝え送る意。',ja:'【呉音】デン／【漢音】テン（伝言・伝達・宣伝）',ko:'전 (jeon)（전달 [傳達]・전설 [傳說]）',tw:'chuán / ㄔㄨㄢˊ（傳達 chuándá・傳說 chuánshuō）'},
 '経':{core:'【形声】旧字「經」は糸が意味要素、巠が音符。縦糸から、筋道を通る・経る意。',ja:'【呉音】キョウ／【漢音】ケイ（経文・経済・経験）',ko:'경 (gyeong)（경험 [經驗]・경제 [經濟]）',tw:'jīng / ㄐㄧㄥ（經驗 jīngyàn・經濟 jīngjì）'},
 '過':{core:'【形声】辵が意味要素、咼が音符。通り越す・度をこえる意。',ja:'【漢音】カ（過去・通過・過失）',ko:'과 (gwa)（과거 [過去]・통과 [通過]）',tw:'guò / ㄍㄨㄛˋ（過去 guòqù・經過 jīngguò）'},
 '然':{core:'【形声】火が意味要素、肰が音符。もとは燃える意を表し、のちに「そのようである」の意。',ja:'【呉音】ゼン／【漢音】ネン（自然・当然・天然）',ko:'연 (yeon)（자연 [自然]・당연 [當然]）',tw:'rán / ㄖㄢˊ（自然 zìrán・當然 dāngrán）'},
 '断':{core:'【会意】旧字「斷」は糸状のものを斤（おの）で切る形。切る・判断を下す意。',ja:'【漢音】ダン（判断・断定・中断）',ko:'단 (dan)（판단 [判斷]・중단 [中斷]）',tw:'duàn / ㄉㄨㄢˋ（判斷 pànduàn・中斷 zhōngduàn）'},
 '務':{core:'【形声】力が意味要素、敄が音符。力を尽くして取り組むべき仕事の意。',ja:'【漢音】ム（任務・業務・勤務）',ko:'무 (mu)（임무 [任務]・업무 [業務]）',tw:'wù / ㄨˋ（任務 rènwù・業務 yèwù）'},
 '食':{core:'【会意】食物を盛った器とふたの形に由来し、食べる・食物の意。',ja:'【呉音】ジキ／【漢音】ショク（食事・食堂・飲食）',ko:'식 (sik)（식사 [食事]・음식 [飲食]）',tw:'shí / ㄕˊ（食物 shíwù・飲食 yǐnshí）'},
 '企':{core:'【会意】人と止（足）の形を含み、つま先立って望み見る・くわだてる意。',ja:'【漢音】キ（企画・企業・企図）',ko:'기 (gi)（기획 [企劃]・기업 [企業]）',tw:'qǐ / ㄑㄧˇ（企劃 qǐhuà・企業 qǐyè）'}
};
for(const dataset of DATASETS)for(const card of dataset.characterCards||[]){const completion=CHARACTER_CARD_COMPLETIONS[card.character];if(completion&&/字音分類.*確認|韓国漢字音.*参照|台湾華語音.*参照/.test([card.ja,card.ko,card.tw].join(' ')))Object.assign(card,completion);}
COLLOCATIONS=DATASETS.flatMap(dataset=>dataset.collocations||[]);
const JAN2_SYNC=[
{ds:SINO_KOREAN,path:'raw/notes/brainstorm_20270101_200024_478.md',id:'record',hanja:'記錄',ko:'기록',roman:'girok',ja:'記録',jr:'きろく',tw:'記錄',py:'jìlù',zh:'ㄐㄧˋ ㄌㄨˋ',meaning:'書き留めた情報・記載。台湾教育部辞典で記錄の音と語義を確認。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_200334_656.md',id:'future',hanja:'今後',ko:'금후',roman:'geumhu',ja:'今後',jr:'こんご',tw:'今後',py:'jīnhòu',zh:'ㄐㄧㄣ ㄏㄡˋ',meaning:'これから先。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_201203_928.md',id:'excellent',hanja:'優秀',ko:'우수',roman:'usu',ja:'優秀',jr:'ゆうしゅう',tw:'優秀',py:'yōuxiù',zh:'ㄧㄡ ㄒㄧㄡˋ',meaning:'能力や品質が特にすぐれていること。'},
{ds:BIGBANG_FXXKIT,path:'raw/notes/brainstorm_20270101_201643_538.md',id:'liaison',hanja:'連繫',ko:'연계',roman:'yeongye',ja:'連携',jr:'れんけい',tw:'連繫',py:'liánxì',zh:'ㄌㄧㄢˊ ㄒㄧˋ',meaning:'物事をつなぎ、関係づけること。日本語は「連携」、韓国語は「連繫」の漢字表記を用いる。台湾教育部辞典で連繫 liánxì を確認。'},
{ds:BIGBANG_FXXKIT,path:'raw/notes/brainstorm_20270101_201711_275.md',id:'chain',hanja:'連鎖',ko:'연쇄',roman:'yeonswae',ja:'連鎖',jr:'れんさ',tw:'連鎖',py:'liánsuǒ',zh:'ㄌㄧㄢˊ ㄙㄨㄛˇ',meaning:'複数の事柄が鎖のようにつながること。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20270101_202020_961.md',id:'ending',hanja:'終了',ko:'종료',roman:'jongnyo',ja:'終了',jr:'しゅうりょう',tw:'終了',py:'zhōngliǎo',zh:'ㄓㄨㄥ ㄌㄧㄠˇ',meaning:'物事が終わること。台湾華語では終了も辞書語だが、日常の「終わる」は結束 jiéshù が自然。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20270101_203836_036.md',id:'planning',hanja:'企劃',ko:'기획',roman:'gihoek',ja:'企画',jr:'きかく',tw:'企劃',py:'qǐhuà',zh:'ㄑㄧˇ ㄏㄨㄚˋ',meaning:'計画を立て、実施内容を組み立てること。日本語字体は企画。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_204633_588.md',id:'cooperation',hanja:'協力',ko:'협력',roman:'hyeomnyeok',ja:'協力',jr:'きょうりょく',tw:'協力',py:'xiélì',zh:'ㄒㄧㄝˊ ㄌㄧˋ',meaning:'力を合わせて物事にあたること。台湾教育部辞典で協力 xiélì を確認。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_210045_167.md',id:'advantage',hanja:'有利',ko:'유리',roman:'yuri',ja:'有利',jr:'ゆうり',tw:'有利',py:'yǒulì',zh:'ㄧㄡˇ ㄌㄧˋ',meaning:'利益や好都合があること。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20270101_210423_045.md',id:'work',hanja:'作業',ko:'작업',roman:'jageop',ja:'作業',jr:'さぎょう',tw:'作業',py:'zuòyè',zh:'ㄗㄨㄛˋ ㄧㄝˋ',meaning:'目的のために行う仕事・工程。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20270101_210448_676.md',id:'distance',hanja:'距離',ko:'거리',roman:'geori',ja:'距離',jr:'きょり',tw:'距離',py:'jùlí',zh:'ㄐㄩˋ ㄌㄧˊ',meaning:'二点間の隔たり。'},
{ds:BIGBANG_STUDIO54,path:'raw/notes/brainstorm_20270101_210714_517.md',id:'correct-answer',hanja:'正答',ko:'정답',roman:'jeongdap',ja:'正解',jr:'せいかい',tw:'正解',py:'zhèngjiě',zh:'ㄓㄥˋ ㄐㄧㄝˇ',meaning:'問いに対する正しい答え。韓国語は正答、日本語・台湾華語は正解。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_211748_585.md',id:'party',hanja:'一行',ko:'일행',roman:'ilhaeng',ja:'一行',jr:'いっこう',tw:'一行',py:'yīxíng',zh:'ㄧ ㄒㄧㄥˊ',meaning:'連れ立って行動する一団。日本語の「一行」は文脈により一団または文章の一行を指す。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_212030_324.md',id:'temporary',hanja:'一時的',ko:'일시적',roman:'ilsijeok',ja:'一時的',jr:'いちじてき',tw:'一時性',py:'yīshíxìng',zh:'ㄧ ㄕˊ ㄒㄧㄥˋ',meaning:'限られた期間だけ続くさま。台湾華語では一時性的・暫時的などが自然。'},
{ds:BIGBANG_LOSER,path:'raw/notes/brainstorm_20270101_212217_650.md',id:'comparatively',hanja:'比較的',ko:'비교적',roman:'bigyojeok',ja:'比較的',jr:'ひかくてき',tw:'比較',py:'bǐjiào',zh:'ㄅㄧˇ ㄐㄧㄠˋ',meaning:'他と比べた程度を表す。台湾華語では副詞の比較 bǐjiào が自然。'},
{ds:SINO_KOREAN,path:'raw/notes/essay_20270101_094733.md',id:'essay-freedom',hanja:'自由',ko:'자유',roman:'jayu',ja:'自由',jr:'じゆう',tw:'自由',py:'zìyóu',zh:'ㄗˋ ㄧㄡˊ',meaning:'作文添削データの出典。'},
{ds:SINO_KOREAN,path:'raw/notes/essay_20270101_095709.md',id:'essay-ambition-a',hanja:'欲心',ko:'욕심',roman:'yoksim',ja:'欲',jr:'よく',tw:'慾望',py:'yùwàng',zh:'ㄩˋ ㄨㄤˋ',meaning:'作文添削データの出典。'},
{ds:SINO_KOREAN,path:'raw/notes/essay_20270101_095721.md',id:'essay-ambition-b',hanja:'欲心',ko:'욕심',roman:'yoksim',ja:'欲',jr:'よく',tw:'慾望',py:'yùwàng',zh:'ㄩˋ ㄨㄤˋ',meaning:'作文添削データの出典。'}
];
for(const w of JAN2_SYNC){const d=w.ds;d.sources=d.sources||[];if(!d.sources.includes(w.path))d.sources.push(w.path);if(w.id.startsWith('essay-'))continue;const y=1300+d.nodes.length*2;d.branches.push([w.id,`${w.ko}・${w.hanja}`]);d.nodes.push({id:`${w.id}-sync-root`,label:`${w.ko}\n${w.hanja}`,stage:0,y,branch:w.id,description:w.meaning,rules:['三言語の語彙対応。共有漢字は直接借用経路を示さない。'],cognates:[w.ja,w.tw]},{id:`${w.id}-sync-hanja`,label:`${w.hanja}\n語義・表記`,stage:1,y,branch:w.id,description:w.meaning,rules:['字源・個別の中古中国語再構音は未確認。'],cognates:[w.hanja]},{id:`${w.id}-sync-ko`,label:`韓国語【韓国漢字音】\n${w.ko} ${w.roman}`,stage:2,y,branch:w.id,description:`${w.ko}（${w.hanja}）。`,rules:[`【韓国漢字音】${w.roman}。`],cognates:[w.hanja]},{id:`${w.id}-sync-ja`,label:`日本語【漢字語】\n${w.ja} ${w.jr}`,stage:3,y,branch:w.id,description:`${w.ja}（${w.jr}）。`,rules:['語全体の読みを示す。'],cognates:[w.hanja]},{id:`${w.id}-sync-tw`,label:`台湾華語【現代標準音】\n${w.py} / ${w.zh}`,stage:4,y,branch:w.id,description:`${w.tw}。`,rules:[`【台湾華語音（現代標準音）】${w.py} / ${w.zh}。`],cognates:[w.hanja]});d.edges.push({from:`${w.id}-sync-root`,to:`${w.id}-sync-hanja`,label:'語義・表記',branch:w.id},{from:`${w.id}-sync-hanja`,to:`${w.id}-sync-ko`,label:'韓国漢字音',branch:w.id},{from:`${w.id}-sync-hanja`,to:`${w.id}-sync-ja`,label:'日本語',branch:w.id},{from:`${w.id}-sync-hanja`,to:`${w.id}-sync-tw`,label:'台湾華語',branch:w.id});d.characterCards=d.characterCards||[];for(const ch of [...new Set([...w.hanja])]){let c=d.characterCards.find(x=>x.character===ch);if(!c){c={character:ch,core:'成り立ちの詳細と単字のコアイメージは未確認。',ja:`【漢字音】熟語例 ${w.ja}（${w.jr}）。`,ko:`韓国漢字音。熟語例 ${w.ko}（${w.hanja}）、音節分類は未確認。`,tw:`台湾華語音。熟語例 ${w.tw}（${w.py} / ${w.zh}）。`,relatedWords:[],mapTerms:[]};d.characterCards.push(c)}c.relatedWords=[...new Set([...(c.relatedWords||[]),`${w.ko} (${w.hanja})`])];c.mapTerms=c.mapTerms||[];for(const t of [{language:'ja',term:w.ja,reading:w.jr},{language:'ko',hangul:w.ko,hanja:w.hanja,reading:w.roman},{language:'tw',term:w.tw,reading:w.py}]){const k=t.language==='ko'?`${t.hangul}|${t.hanja}`:`${t.term}|${t.reading}`;if(!c.mapTerms.some(x=>(x.language==='ko'?`${x.hangul}|${x.hanja}`:`${x.term}|${x.reading}`)===k))c.mapTerms.push(t)}}}
const JAN2_CARD_READINGS={
'記':['【漢音】キ（記録）','기 gi（기록・記錄）','jì / ㄐㄧˋ（記錄 jìlù）'],'錄':['【漢音】ロク（記録）','록 rok（기록・記錄）','lù / ㄌㄨˋ（記錄 jìlù）'],
'今':['【漢音】コン（今後）','금 geum（금후・今後）','jīn / ㄐㄧㄣ（今後 jīnhòu）'],'後':['【漢音】ゴ（今後）','후 hu（금후・今後）','hòu / ㄏㄡˋ（今後 jīnhòu）'],
'優':['【漢音】ユウ（優秀）','우 u（우수・優秀）','yōu / ㄧㄡ（優秀 yōuxiù）'],'秀':['【漢音】シュウ（優秀）','수 su（우수・優秀）','xiù / ㄒㄧㄡˋ（優秀 yōuxiù）'],
'連':['【漢音】レン（連携・連鎖）','련/연 ryeon/yeon（연계・連繫）','lián / ㄌㄧㄢˊ（連繫 liánxì）'],'繫':['【漢音】ケイ（連繫）','계 gye（연계・連繫）','xì / ㄒㄧˋ（連繫 liánxì）'],'鎖':['【漢音】サ（連鎖）','쇄 swae（연쇄・連鎖）','suǒ / ㄙㄨㄛˇ（連鎖 liánsuǒ）'],
'終':['【漢音】シュウ（終了）','종 jong（종료・終了）','zhōng / ㄓㄨㄥ（終了 zhōngliǎo）'],'了':['【漢音】リョウ（終了）','료 ryo（종료・終了）','liǎo / ㄌㄧㄠˇ（終了 zhōngliǎo）'],
'企':['【漢音】キ（企画）','기 gi（기획・企劃）','qǐ / ㄑㄧˇ（企劃 qǐhuà）'],'劃':['【漢音】カク（企画）','획 hoek（기획・企劃）','huà / ㄏㄨㄚˋ（企劃 qǐhuà）'],
'協':['【漢音】キョウ（協力）','협 hyeop（협력・協力）','xié / ㄒㄧㄝˊ（協力 xiélì）'],'力':['【漢音】リョク（協力）','력/역 ryeok/yeok（협력・協力）','lì / ㄌㄧˋ（協力 xiélì）'],
'有':['【漢音】ユウ（有利）','유 yu（유리・有利）','yǒu / ㄧㄡˇ（有利 yǒulì）'],'利':['【漢音】リ（有利）','리 ri（유리・有利）','lì / ㄌㄧˋ（有利 yǒulì）'],
'作':['【漢音】サク（作業）','작 jak（작업・作業）','zuò / ㄗㄨㄛˋ（作業 zuòyè）'],'業':['【漢音】ギョウ（作業）','업 eop（작업・作業）','yè / ㄧㄝˋ（作業 zuòyè）'],
'距':['【漢音】キョ（距離）','거 geo（거리・距離）','jù / ㄐㄩˋ（距離 jùlí）'],'離':['【漢音】リ（距離）','리 ri（거리・距離）','lí / ㄌㄧˊ（距離 jùlí）'],
'正':['【漢音】セイ（正解・正答）','정 jeong（정답・正答）','zhèng / ㄓㄥˋ（正解 zhèngjiě）'],'答':['【漢音】トウ（正答）','답 dap（정답・正答）','dá / ㄉㄚˊ（問答 wèndá）'],
'一':['【漢音】イチ（一般）。一行は慣用的に「いっこう」','일 il（一時的・一行）','yī / ㄧ（一時性 yīshíxìng）'],'行':['【漢音】コウ（行列）。一行は「いっこう」','행 haeng（일행・一行）','xíng / ㄒㄧㄥˊ（一行 yīxíng）'],
'時':['【漢音】ジ（一時的）','시 si（일시적・一時的）','shí / ㄕˊ（一時性 yīshíxìng）'],'的':['【漢音】テキ（比較的）','적 jeok（비교적・比較的）','de / ㄉㄜ˙（比較的 bǐjiào de）'],
'比':['【漢音】ヒ（比較）','비 bi（비교・比較）','bǐ / ㄅㄧˇ（比較 bǐjiào）'],'較':['【漢音】カク（比較）','교 gyo（비교・比較）','jiào / ㄐㄧㄠˋ（比較 bǐjiào）']
};
for(const d of [SINO_KOREAN,BIGBANG_LOSER,BIGBANG_FXXKIT,BIGBANG_STUDIO54])for(const card of d.characterCards||[])if(JAN2_CARD_READINGS[card.character]){const [ja,ko,tw]=JAN2_CARD_READINGS[card.character];card.ja=ja;card.ko=ko;card.tw=tw}
SINO_KOREAN.references=[...(SINO_KOREAN.references||[]),['台灣教育部《重編國語辭典修訂本》「記錄」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=88669']];
BIGBANG_FXXKIT.references=[...(BIGBANG_FXXKIT.references||[]),['台灣教育部《重編國語辭典修訂本》「連繫」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=64018']];
BIGBANG_LOSER.references=[...(BIGBANG_LOSER.references||[]),['台灣教育部《重編國語辭典修訂本》「協力」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=105900']];
BIGBANG_STUDIO54.references=[...(BIGBANG_STUDIO54.references||[]),['台灣教育部《重編國語辭典修訂本》「終了」','https://dict.revised.moe.edu.tw/dictView.jsp?ID=120233']];
const JAN2_PRACTICE=[
['record','기록을 남기다','기록','을','남기다','기록을 남기다','기록을 남겨요','기록을 남겼어요','기록을 남긴 내용','회의 내용을 ___ .','기록을 남겼어요','기억해 둘 일을 써 보세요.','meeting notes notebook'],
['future','앞으로의 계획','계획','을','세우다','앞으로의 계획을 세우다','앞으로의 계획을 세워요','앞으로의 계획을 세웠어요','앞으로의 계획을 세운 사람','새해를 앞두고 ___ .','앞으로의 계획을 세웠어요','앞으로 할 일을 써 보세요.','calendar planning desk'],
['excellent','우수한 성적','성적','을','받다','우수한 성적을 받다','우수한 성적을 받아요','우수한 성적을 받았어요','우수한 성적을 받은 학생','그 학생은 ___ .','우수한 성적을 받았어요','잘 해낸 일을 써 보세요.','student report card'],
['liaison','연계가 되다','연계','가','되다','기관 간 연계가 되다','기관 간 연계가 돼요','기관 간 연계가 됐어요','기관 간 연계가 된 사업','두 기관은 ___ .','기관 간 연계가 돼요','함께 진행하는 일을 써 보세요.','team planning connection'],
['chain','연쇄 반응이 일어나다','반응','이','일어나다','연쇄 반응이 일어나다','연쇄 반응이 일어나요','연쇄 반응이 일어났어요','연쇄 반응이 일어난 상황','작은 변화 뒤에 ___ .','연쇄 반응이 일어났어요','연이어 일어난 일을 써 보세요.','domino chain reaction'],
['ending','작업을 종료하다','작업','을','종료하다','작업을 종료하다','작업을 종료해요','작업을 종료했어요','종료한 작업','저녁에 ___ .','작업을 종료했어요','끝낸 일을 써 보세요.','computer work finish'],
['planning','행사를 기획하다','행사','를','기획하다','행사를 기획하다','행사를 기획해요','행사를 기획했어요','기획한 행사','친구들과 ___ .','행사를 기획했어요','준비하고 싶은 행사를 써 보세요.','event planning friends'],
['cooperation','서로 협력하다','서로','가','협력하다','서로 협력하다','서로 협력해요','서로 협력했어요','서로 협력한 팀','우리는 ___ .','서로 협력했어요','힘을 합친 경험을 써 보세요.','teamwork group project'],
['advantage','유리한 조건','조건','이','유리하다','조건이 유리하다','조건이 유리해요','조건이 유리했어요','조건이 유리한 상황','이번에는 우리에게 ___ .','조건이 유리했어요','유리했던 상황을 써 보세요.','sports advantage team'],
['work','작업을 마치다','작업','을','마치다','작업을 마치다','작업을 마쳐요','작업을 마쳤어요','마친 작업','오늘 안에 ___ .','작업을 마쳤어요','오늘 끝낸 일을 써 보세요.','work desk finished'],
['distance','거리가 멀다','거리','가','멀다','거리가 멀다','거리가 멀어요','거리가 멀었어요','거리가 먼 장소','집에서 학교까지 ___ .','거리가 멀어요','자주 가는 곳까지의 거리를 써 보세요.','road distance travel'],
['correct-answer','정답을 맞히다','정답','을','맞히다','정답을 맞히다','정답을 맞혀요','정답을 맞혔어요','정답을 맞힌 문제','퀴즈에서 ___ .','정답을 맞혔어요','풀었던 문제를 써 보세요.','quiz answer classroom'],
['party','일행과 함께 가다','일행','과','함께 가다','일행과 함께 가다','일행과 함께 가요','일행과 함께 갔어요','일행과 함께 간 사람','여행할 때 ___ .','일행과 함께 갔어요','누구와 함께한 여행인지 써 보세요.','travel group walking'],
['temporary','일시적인 변화','변화','가','생기다','일시적인 변화가 생기다','일시적인 변화가 생겨요','일시적인 변화가 생겼어요','일시적인 변화가 생긴 이유','날씨 때문에 ___ .','일시적인 변화가 생겼어요','잠깐 달라졌던 일을 써 보세요.','weather temporary change'],
['comparatively','비교적 간단하다','비교적','으로','간단하다','비교적 간단하다','비교적 간단해요','비교적 간단했어요','비교적 간단한 방법','이 문제는 ___ .','비교적 간단해요','쉽거나 어려웠던 일을 비교해 써 보세요.','simple task comparison']
];
for(const row of JAN2_PRACTICE){const [id,phrase,noun,pg,pred,base,polite,past,adn,prompt,answer,scenario,imageKeywords]=row;const w=JAN2_SYNC.find(x=>x.id===id);const p=practice(`jan2-${id}`,phrase,noun,phrase,noun,pg,pg,pred,`${phrase} を使う自然な連語。`,base,polite,past,adn,prompt,answer,scenario);p.imageKeywords=imageKeywords.split(' ').join(', ');w.ds.collocations.push(p)}
for(const [a,b,reason] of [[SINO_KOREAN,BIGBANG_LOSER,'漢字語を構成する文字が重複し、日本語・韓国語・台湾華語の語彙対応を並べて比較できる。'],[BIGBANG_LOSER,BIGBANG_FXXKIT,'「連」など共有漢字を含む漢字語を別資料間で比較できる。'],[BIGBANG_LOSER,BIGBANG_STUDIO54,'「後」など共有漢字を含む語彙の三言語対応を比較できる。'],[BIGBANG_FXXKIT,BIGBANG_STUDIO54,'共有する漢字「作・業・連」などを含む語彙を資料横断で比較できる。']]){if(!a.relatedTrees.some(x=>x.id===b.id))a.relatedTrees.push({id:b.id,label:b.name,reason});if(!b.relatedTrees.some(x=>x.id===a.id))b.relatedTrees.push({id:a.id,label:a.name,reason})}
if(!BIGBANG_LOSER.sources.includes('raw/notes/brainstorm_20270101_210105_500.md'))BIGBANG_LOSER.sources.push('raw/notes/brainstorm_20270101_210105_500.md');
SINO_KOREAN.notes=(SINO_KOREAN.notes||'')+' 2027-01-01追加: 記録（기록・記錄）を統合。作文添削依頼は corrections に保存。';
const JAN2_CORRECTIONS=[{essayId:'essay_20270101_094733_101',rating:'文法は正しい。抗議活動の意味では「데모」より「시위」が明確。',natural:'시위에 참여해 자유를 얻었어요.（デモに参加して自由を得ました。）',tip:'「데모」も使われますが、抗議・デモ行進なら「시위」が一般的です。「시위에 참여하다」で「デモに参加する」。過去の経験なので 얻어요 より 얻었어요 が自然です。'},{essayId:'essay_20270101_095709_732',rating:'意味は伝わる。スペルと文の組み立てを直すと自然。',natural:'이 가족은 새 집을 사려는 욕심이 있어요.（この家族には新しい家を買いたいという欲があります。）',tip:'「세로운」ではなく「새로운」です。ここでは「새 집」（新しい家）が自然。「욕심은 … 거예요」より「… 욕심이 있어요」とすると、欲しい対象がはっきりします。'},{essayId:'essay_20270101_095721_269',rating:'意味は伝わる。スペルと文の組み立てを直すと自然。',natural:'이 가족은 새 집을 사려는 욕심이 있어요.（この家族には新しい家を買いたいという欲があります。）',tip:'「세로운」ではなく「새로운」です。ここでは「새 집」（新しい家）が自然。「욕심은 … 거예요」より「… 욕심이 있어요」とすると、欲しい対象がはっきりします。'}];
const YUDAN={id:'yudan',ja:'油断',jaReading:'ゆだん',ko:'방심',hanja:'放心',roman:'bangsim',tw:'疏忽',pinyin:'shūhū',zhuyin:'ㄕㄨ ㄏㄨ',meaning:'気を許して注意を怠ること。韓国語・台湾華語は意味上の対応語で、「油断」という漢字語の直訳ではない。'};
BIGBANG_STUDIO54.branches.push(['yudan','油断・意味対応語']);
BIGBANG_STUDIO54.nodes.push(
 {id:'yudan-root',label:'油断\nゆだん',stage:0,y:1180,branch:'yudan',description:YUDAN.meaning,rules:['日本語固有の語彙として扱う。語源説は複数あり、油鉢の説話は有力説の一つ。'],cognates:['韓国語 방심','台湾華語 疏忽']},
 {id:'yudan-ja',label:'日本語\n油断 ゆだん',stage:3,y:1180,branch:'yudan',description:'油断（ゆだん）。必要な注意を怠ること。',rules:['熟語例：油断大敵（ゆだんたいてき）。'],cognates:['気を許して注意を怠る']},
 {id:'yudan-ko',label:'韓国語【意味対応】\n방심 bangsim（放心）',stage:2,y:1180,branch:'yudan',description:'韓国語 방심（放心）は気を緩めて注意を怠ること。油断の直訳語ではない。',rules:['【韓国漢字音】방심（放心）。日本語の「油断」と漢字語として同根とは確認されない。'],cognates:['부주의（不注意）']},
 {id:'yudan-tw',label:'台湾華語【意味対応】\n疏忽 shūhū / ㄕㄨ ㄏㄨ',stage:4,y:1180,branch:'yudan',description:'疏忽は不注意・おろそかにすること。台湾華語の意味対応語。',rules:['台湾華語音（現代標準音）shūhū / ㄕㄨ ㄏㄨ。'],cognates:['粗心 cūxīn','大意 dàyi']}
);
BIGBANG_STUDIO54.edges.push({from:'yudan-root',to:'yudan-ja',label:'日本語語彙',branch:'yudan'},{from:'yudan-root',to:'yudan-ko',label:'意味対応',branch:'yudan'},{from:'yudan-root',to:'yudan-tw',label:'意味対応',branch:'yudan'});
for(const card of [
 {character:'油',core:'「水」偏と「由」を組み合わせた形声字。液体状の油を表す。',ja:'【漢音】ユ（油脂）。訓読み：あぶら（油絵）。',ko:'유 yu（유지・油脂）',tw:'yóu / ㄧㄡˊ（油脂 yóuzhī）',relatedWords:['油断（ゆだん）'],mapTerms:[{language:'ja',term:'油断',reading:'ゆだん'},{language:'ko',hangul:'방심',hanja:'放心',reading:'bangsim'},{language:'tw',term:'疏忽',reading:'shūhū'}]},
 {character:'断',core:'新字体「断」は旧字体「斷」の略体。古い字形の細部・字源説明は未確認。',ja:'【漢音】ダン（断定・判断）。',ko:'단 dan（단정・断定）',tw:'duàn / ㄉㄨㄢˋ（斷定 duàndìng）',relatedWords:['油断（ゆだん）'],mapTerms:[{language:'ja',term:'油断',reading:'ゆだん'},{language:'ko',hangul:'방심',hanja:'放心',reading:'bangsim'},{language:'tw',term:'疏忽',reading:'shūhū'}]}
]){const existing=BIGBANG_STUDIO54.characterCards.find(x=>x.character===card.character);if(existing)Object.assign(existing,card);else BIGBANG_STUDIO54.characterCards.push(card)}
BIGBANG_STUDIO54.collocations.push(practice('studio-yudan-careful','방심하지 않다','방심','하지','않다','방심하지 않다','방심하지 않아요','방심하지 않았어요','방심하지 않는 사람','중요한 일을 할 때 ___ .','방심하지 않아요','실수하지 않도록 주의하는 상황을 써 보세요.','careful work focus'));BIGBANG_STUDIO54.collocations.at(-1).imageKeywords='focused work careful attention';
return {PIE,HANZI,SINO_KOREAN,BIGBANG_LOSER,BIGBANG_LAST_DANCE,BIGBANG_STUDIO54,BIGBANG_FXXKIT,DATASETS,CHARACTER_LIBRARY,COLLOCATIONS:DATASETS.flatMap(dataset=>dataset.collocations||[]),corrections:JAN2_CORRECTIONS};
})();
