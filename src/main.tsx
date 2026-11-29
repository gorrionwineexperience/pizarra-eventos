import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import {ArrowRight,LockKeyhole,Monitor,Sparkles} from 'lucide-react';
import Studio from './studio';
import Display from './tv/display';
import {Screen} from './screen';
import {initialBoard} from './model';
import {appURL,authURL,completeEditorSignIn,hasEditorSession} from './runtime';
import './fonts.css';import './globals.css';import './premium.css';import './awards.css';import './welcome.css';
function Welcome({error}:{error?:string}){
 const [board]=useState(initialBoard);
 return <div className="welcome-page"><header className="welcome-header"><a className="brand-logo" href={appURL('/')}><span className="logo-mark"><Monitor size={21}/></span><span>pizarra<span className="logo-period">.</span></span><small>ATELIER DE EVENTOS</small></a><a className="welcome-tv-link" href={appURL('/tv')}><Monitor size={15}/>Abrir en la TV<ArrowRight size={14}/></a></header><main><div className="welcome-intro"><span className="eyebrow">MENOS PAPEL. MÁS MOMENTOS.</span><h1>El arte de <em>crear ambiente.</em></h1><p>Tu historia, escrita en tiza. Tu evento, en la gran pantalla.</p></div><div className="welcome-layout"><section className="welcome-demo"><div className="welcome-preview-label"><span/>UNA PEQUEÑA MUESTRA DE LO QUE PUEDES CREAR</div><div className="preview-shell"><Screen slide={board.slides[0]} board={board}/></div><div className="welcome-caption"><Sparkles size={15}/><span>Textos a tu manera. Ilustraciones con vida. Ambiente de verdad.</span></div></section><aside className="welcome-access"><span className="welcome-lock"><LockKeyhole size={24}/></span><span className="eyebrow">TU ESPACIO CREATIVO</span><h2>Hazla tuya.</h2><p>Entra a tu estudio para editar los textos, elegir tu letra y enviar los cambios a la TV.</p><a className="btn btn-dark" href={authURL()}>Entrar al estudio<ArrowRight size={15}/></a><small>La edición está protegida.<br/>Solo el propietario puede cambiar la pizarra.</small><div className="welcome-access-divider"/><h3>¿Estás delante de la TV?</h3><p>Abre la vista TV e introduce los seis dígitos de tu estudio. No necesitas iniciar sesión.</p><a className="btn btn-outline" href={appURL('/tv')}><Monitor size={15}/>Conectar esta pantalla</a>{error&&<p className="welcome-error" role="alert">{error}</p>}</aside></div></main><footer>HECHO PARA DISFRUTAR. DISEÑADO PARA RECORDAR.</footer></div>;
}
async function start(){
 const basePath=new URL('.',window.location.href).pathname;
 try{const r=await fetch(basePath+'pizarra-config.json',{cache:'no-store'});if(!r.ok)throw Error();const config=await r.json() as {apiBase:string};const api=new URL(config.apiBase);if(api.protocol!=='https:')throw Error();window.PIZARRA_RUNTIME={pages:true,apiBase:api.origin,basePath};}
 catch{document.getElementById('root')!.textContent='No se ha podido cargar la configuración de Pizarra. Comprueba tu conexión y recarga.';return;}
 let error='';try{completeEditorSignIn();}catch(e){error=e instanceof Error?e.message:'Vuelve a entrar al estudio.';}
 const tv=location.pathname.endsWith('/tv.html');createRoot(document.getElementById('root')!).render(tv?<Display/>:hasEditorSession()?<Studio/>:<Welcome error={error}/>);
}
start();
