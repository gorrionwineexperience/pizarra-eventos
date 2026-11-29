export type SlideKind = 'welcome' | 'menu' | 'message' | 'countdown' | 'awards';
export type Theme = 'chalk' | 'cream' | 'wine';
export type ChalkFont = 'chalk' | 'sketch' | 'hand' | 'brush' | 'serif' | 'sans';
export type SecondaryFont = 'clean' | 'hand' | 'chalk';
export type Labels = { tagline:string; artCaption:string; bottom:string; hours:string; minutes:string; seconds:string };
export const defaultLabels: Labels = {tagline:'BUEN VINO. MEJOR COMPAÑÍA.',artCaption:'un poquito de magia, siempre',bottom:'HECHO PARA DISFRUTAR',hours:'HORAS',minutes:'MINUTOS',seconds:'SEGUNDOS'};
export const fontChoices: {id:ChalkFont;name:string;description:string;family:string}[] = [
 {id:'chalk',name:'Tiza artesanal',description:'Textura de tiza auténtica',family:'"Fredericka the Great", Georgia, serif'},
 {id:'sketch',name:'Tiza dibujada',description:'Trazos dobles a mano',family:'"Cabin Sketch", Georgia, serif'},
 {id:'hand',name:'Tiza manuscrita',description:'Cercana y natural',family:'"Patrick Hand", cursive'},
 {id:'brush',name:'Tiza de autor',description:'Gesto suelto y elegante',family:'"Kalam", cursive'},
 {id:'serif',name:'Editorial',description:'El clásico de la casa',family:'"Playfair Display", Georgia, serif'},
 {id:'sans',name:'Contemporánea',description:'Limpia y directa',family:'"DM Sans", sans-serif'},
];
export type Nominee = {name:string;detail:string};
export const MAX_NOMINEES = 8;
export type Slide = { id:string;kind:SlideKind;name:string;eyebrow:string;title:string;subtitle:string;footer:string;duration:number;theme:Theme;illustration:'wine'|'sparkle'|'none';items:{name:string;detail:string;price:string}[];nominees?:Nominee[];target:string;background:string;font?:ChalkFont;secondaryFont?:SecondaryFont;titleScale?:number; };
export type Board = { name:string;brand:string;slides:Slide[];autoPlay:boolean;transition:'fade'|'slide'|'blur'|'zoom'|'wipe'|'none';animation:boolean;showClock:boolean;ticker:string;tickerEnabled:boolean;paused:boolean;activeId:string;labels?:Partial<Labels>;ambient?:'dust'|'gold'|'stars'|'none';intensity?:'subtle'|'balanced'|'festive';titleEffect?:'write'|'rise'|'glow'|'none';drawIllustration?:boolean;artMotion?:boolean;backgroundMotion?:boolean;frame?:boolean;showProgress?:boolean; };
export const template = (kind:SlideKind,id=Math.random().toString(36).slice(2,10)): Slide => ({
 id,kind,name:({welcome:'Bienvenida',menu:'La carta',message:'Un mensaje especial',countdown:'Cuenta atrás',awards:'Nominaciones a premios'})[kind],
 eyebrow:kind==='awards'?'PREMIOS DE LA NOCHE':kind==='menu'?'PARA COMPARTIR':kind==='countdown'?'EL SIGUIENTE GRAN MOMENTO':kind==='message'?'UN PEQUEÑO RECORDATORIO':'QUÉ BIEN QUE ESTÉS AQUÍ',
 title:kind==='awards'?'Alma de la fiesta':kind==='menu'?'Pequeños bocados.\nGrandes momentos.':kind==='message'?'Lo mejor de esta noche\nes compartirla.':kind==='countdown'?'Estamos a punto\nde empezar.':'Brindemos por\nlos buenos\nmomentos.',
 subtitle:kind==='awards'?'Los nominados son…':kind==='menu'?'Hecho para disfrutar, sin prisa.':kind==='countdown'?'Tu próxima experiencia empieza en…':kind==='message'?'Deja el móvil, levanta la copa y disfruta.':'Vino, bocados y la mejor compañía.',
 footer:kind==='awards'?'UN APLAUSO PARA QUIENES HACEN ESTA NOCHE ESPECIAL.':kind==='menu'?'Pregunta por nuestras opciones sin gluten.':'PONTE CÓMODO. LO BUENO ACABA DE EMPEZAR.',
 duration:15,theme:kind==='awards'?'wine':'chalk',illustration:kind==='menu'||kind==='awards'?'none':'wine',font:'chalk',secondaryFont:'hand',titleScale:1,
 items:[{name:'Burrata & anchoa',detail:'Con pistacho y un toque de limón',price:'8,50 €'},{name:'Croquetas de ibérico',detail:'Cremosas por dentro. Inolvidables.',price:'7,00 €'},{name:'Una copa de vino',detail:'Déjate sorprender por nuestra selección',price:'4,00 €'}],
 ...(kind==='awards'?{nominees:[{name:'Nominado 1',detail:''},{name:'Nominado 2',detail:''},{name:'Nominado 3',detail:''}]}:{}),
 target:kind==='countdown'?new Date(Date.now()+3600000-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16):'',background:'',
});
export function initialBoard(): Board {
 const welcome=template('welcome','bienvenida'),menu=template('menu','la-carta'),message=template('message','un-brindis');
 message.name='Un brindis';message.title='La vida pasa.\nLos buenos momentos\nse quedan.';message.theme='cream';message.illustration='sparkle';
 return {name:'Una noche en El Nido',brand:'EL NIDO',slides:[welcome,menu,message],autoPlay:true,transition:'fade',animation:true,showClock:true,ticker:'Disfruta del momento. Nosotros ponemos el resto. ✦ Bienvenidos a El Nido.',tickerEnabled:true,paused:false,activeId:welcome.id,labels:{...defaultLabels},ambient:'dust',intensity:'balanced',titleEffect:'write',drawIllustration:true,artMotion:true,backgroundMotion:true,frame:true,showProgress:true};
}
const string=(v:unknown,max:number):v is string=>typeof v==='string'&&v.length<=max;
const optionalChoice=(v:unknown,allowed:string[])=>v===undefined||(typeof v==='string'&&allowed.includes(v));
export function validateBoard(value:unknown):value is Board {
 if(!value||typeof value!=='object')return false;const b=value as Board;
 if(!string(b.name,100)||!string(b.brand,60)||!string(b.ticker,300)||!Array.isArray(b.slides)||b.slides.length<1||b.slides.length>20||!b.slides.some(s=>s?.id===b.activeId))return false;
 if(!['animation','autoPlay','showClock','tickerEnabled','paused'].every(k=>typeof (b as any)[k]==='boolean'))return false;
 if(!['fade','slide','blur','zoom','wipe','none'].includes(b.transition))return false;
 if(!['drawIllustration','artMotion','backgroundMotion','frame','showProgress'].every(k=>(b as any)[k]===undefined||typeof (b as any)[k]==='boolean'))return false;
 if(!optionalChoice(b.ambient,['dust','gold','stars','none'])||!optionalChoice(b.intensity,['subtle','balanced','festive'])||!optionalChoice(b.titleEffect,['write','rise','glow','none']))return false;
 if(b.labels!==undefined&&(!b.labels||typeof b.labels!=='object'||Array.isArray(b.labels)||!Object.entries(b.labels).every(([key,v])=>Object.hasOwn(defaultLabels,key)&&string(v,['hours','minutes','seconds'].includes(key)?24:120))))return false;
 return b.slides.every(s=>{
  if(!s||!string(s.id,100)||!string(s.name,80)||!string(s.title,180)||!string(s.eyebrow,100)||!string(s.subtitle,220)||!string(s.footer,180))return false;
  if(!['welcome','menu','message','countdown','awards'].includes(s.kind)||!['chalk','cream','wine'].includes(s.theme)||!['wine','sparkle','none'].includes(s.illustration))return false;
  if(!Number.isFinite(s.duration)||s.duration<5||s.duration>120||!string(s.target,40)||(s.target!==''&&Number.isNaN(Date.parse(s.target))))return false;
  if(!string(s.background,100)||(s.background!==''&&!/^\/api\/images\?id=[a-f0-9-]{36}$/.test(s.background)))return false;
  if(!optionalChoice(s.font,fontChoices.map(f=>f.id))||!optionalChoice(s.secondaryFont,['clean','hand','chalk'])||(s.titleScale!==undefined&&(!Number.isFinite(s.titleScale)||s.titleScale<.7||s.titleScale>1.25)))return false;
  if(s.nominees!==undefined&&(!Array.isArray(s.nominees)||s.nominees.length<1||s.nominees.length>MAX_NOMINEES||!s.nominees.every(n=>n&&string(n.name,80)&&string(n.detail,120))))return false;
  if(s.kind==='awards'&&!s.nominees)return false;
  return Array.isArray(s.items)&&s.items.length<=8&&s.items.every(i=>i&&string(i.name,80)&&string(i.detail,120)&&string(i.price,25));
 });
}
