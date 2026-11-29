type PizarraRuntime={pages?:boolean;apiBase?:string;basePath?:string};
declare global {interface Window {PIZARRA_RUNTIME?:PizarraRuntime}}
const settings=():PizarraRuntime=>typeof window!=='undefined'?window.PIZARRA_RUNTIME??{}:{};
const sessionKey=()=>`pizarra-editor:${settings().basePath||'/'}`;
export const apiURL=(path:string)=>(settings().apiBase||'').replace(/\/$/,'')+path;
export function appURL(path='/'){if(!settings().pages)return path;const base=settings().basePath||'./';return base+(path==='/tv'?'tv.html':'');}
export function tvAddress(){return new URL(appURL('/tv'),window.location.origin).toString();}
export function authURL(){if(!settings().pages)return '/signin-with-chatgpt?return_to=/';const state=sessionStorage.getItem(sessionKey()+':state')||crypto.randomUUID();sessionStorage.setItem(sessionKey()+':state',state);return apiURL('/api/authorize?state='+encodeURIComponent(state)+'&return_to='+encodeURIComponent(window.location.origin+(settings().basePath||'/')));}
export function completeEditorSignIn(){const p=new URLSearchParams(location.hash.slice(1)),token=p.get('editor_token');if(!token)return;const expected=sessionStorage.getItem(sessionKey()+':state');history.replaceState(null,'',location.pathname+location.search);if(!expected||p.get('state')!==expected)throw new Error('No se ha podido validar el inicio de sesión. Vuelve a entrar al estudio.');sessionStorage.setItem(sessionKey(),token);sessionStorage.removeItem(sessionKey()+':state');}
export function signOutEditor(){sessionStorage.removeItem(sessionKey());location.reload();}
export function hasEditorSession(){return !settings().pages||!!sessionStorage.getItem(sessionKey());}
export async function apiFetch(path:string,init:RequestInit={}){const headers=new Headers(init.headers);if(settings().pages){const token=sessionStorage.getItem(sessionKey());if(token)headers.set('Authorization','Bearer '+token);}const response=await fetch(apiURL(path),{...init,headers});if(response.status===401&&settings().pages)window.dispatchEvent(new Event('pizarra-session-expired'));return response;}
