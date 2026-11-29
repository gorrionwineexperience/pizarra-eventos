'use client';
import {useEffect,useId,useLayoutEffect,useRef,useState} from 'react';
import {Trophy} from 'lucide-react';
import {Board,Slide,Labels,defaultLabels} from './model';
import type {CSSProperties} from 'react';
import {apiURL} from './runtime';
export function WineArt(){const patternId=useId().replace(/:/g,'');return <svg className="wine-art" viewBox="0 0 350 370" fill="none" aria-hidden="true">
 <defs><pattern id={patternId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 0v7" stroke="currentColor" strokeWidth=".7" opacity=".26"/></pattern></defs>
 <circle cx="173" cy="176" r="119" className="art-sun"/><circle cx="173" cy="176" r="119" fill={`url(#${patternId})`}/>
 <g className="glass glass-left" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M93 82c-5 21-10 48 1 67 8 13 26 16 38 8 20-14 20-44 21-64L93 82Z"/><path d="M93 120c16-7 33 13 58 4M119 162l-13 73M79 234c17-1 40 3 51 10M108 237l-28-3M121 170l-9 52"/><path d="M99 91l-4 21M99 130c0 10 4 15 10 18" opacity=".6"/></g>
 <g className="glass glass-right" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M207 93c-1 21 0 52 19 65 12 9 30 7 39-6 12-17 10-42 7-64L207 93Z"/><path d="M209 123c20 8 37-10 64-4M243 164l5 75M223 247c15-7 36-10 51-8M230 243l-7 4M218 103l1 14M220 136c2 10 6 15 12 18"/><path d="M246 172l1 52" opacity=".5"/></g>
 <g className="art-star" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M176 58v23M165 69h23M169 61l14 16M169 77l14-16M295 211v18M286 220h18M59 156v15M52 163h14"/><path d="M58 91l-6-9M72 85l-2-10M48 104l-10-4"/></g>
 <path d="M126 282c20 9 64 13 94 0M138 291c19 5 48 6 65 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".5"/>
 <path d="M72 297c-7-21-2-38 6-51M73 280c-14-2-19-12-15-20 11 2 16 10 15 20ZM76 266c0-14 9-19 16-18-1 12-7 18-16 18ZM73 291c-11 3-19 0-23-8 9-5 18-2 23 8ZM79 256c-5-10-4-18 3-24 8 8 5 17-3 24Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
 <path d="M265 283c14-19 23-29 29-43M279 265c-4-12-1-20 8-22 5 10 2 17-8 22ZM287 253c15 3 22-2 23-11-12-4-20 2-23 11ZM269 278c-8-8-8-17-1-22 8 7 10 15 1 22ZM275 273c13 6 22 4 26-4-11-7-20-5-26 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
 <path d="M120 325c25 9 86 9 110-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity=".3"/>
 </svg>}
function SparkleArt(){return <svg className="sparkle-art" viewBox="0 0 350 370" aria-hidden="true"><g stroke="currentColor" fill="none" strokeWidth="1.5"><path d="M175 36c8 85 33 123 110 145-81 9-105 48-110 147-6-100-36-133-111-147C140 159 167 121 175 36Z"/><path d="M175 72c8 58 32 88 76 109-45 17-67 50-76 107-9-61-31-90-77-107 46-18 69-50 77-109Z"/><circle cx="175" cy="181" r="116" strokeDasharray="2 6" opacity=".6"/><path d="M292 62v32M276 78h32M48 265v32M32 281h32M279 296v17M271 304h17"/><path d="M175 37v290M65 181h220" opacity=".3"/></g></svg>}
function Countdown({target,labels}:{target:string;labels:Labels}){
 const [now,setNow]=useState(0);useEffect(()=>{setNow(Date.now());const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t);},[]);
 const delta=target&&now?Math.max(0,new Date(target).getTime()-now):0;
 const sec=Math.floor(delta/1000),hours=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
 return <div className="countdown"><div><b>{String(Math.min(hours,999)).padStart(2,'0')}</b><small>{labels.hours}</small></div><span>:</span><div><b>{String(m).padStart(2,'0')}</b><small>{labels.minutes}</small></div><span>:</span><div><b>{String(s).padStart(2,'0')}</b><small>{labels.seconds}</small></div></div>;
}
const particlePositions=[[7,24],[18,76],[31,16],[42,65],[54,38],[64,84],[73,22],[88,53],[94,15],[11,89],[23,48],[37,88],[59,12],[81,77],[92,90],[49,46],[15,11],[68,57],[85,35],[35,32]];
function Particles({kind,intensity}:{kind:string;intensity:string}){
 const count=intensity==='subtle'?8:intensity==='festive'?20:13;
 return <div className={`ambient-particles ambient-${kind}`} aria-hidden="true">{particlePositions.slice(0,count).map(([x,y],i)=><i key={i} className="ambient-particle" style={{left:`${x}%`,top:`${y}%`,animationDelay:`${-i*1.7}s`,animationDuration:`${18+i%5*4}s`,'--drift':`${i%2?1:-1}cqw`} as CSSProperties}>{kind==='stars'?'✧':''}</i>)}</div>;
}
function titleSize(slide:Slide){
 let size=slide.kind==='awards'?4.8:slide.kind==='menu'?(slide.items.length>=5?3:4):slide.kind==='message'?5.6:slide.kind==='countdown'?4.9:6.45;
 if(slide.illustration==='none'&&slide.kind!=='menu'&&slide.kind!=='awards')size=6;
 if(slide.title.length>100)size=Math.min(size,slide.illustration==='none'?4.6:3.8);else if(slide.title.length>65)size=Math.min(size,5.1);
 return size*(slide.titleScale??1);
}
export function Screen({slide,board,mini=false,motion=true,index=0}:{slide:Slide;board:Board;mini?:boolean;motion?:boolean;index?:number}){
 const root=useRef<HTMLDivElement>(null),[fit,setFit]=useState(1);const labels={...defaultLabels,...board.labels};
 useLayoutEffect(()=>{const el=root.current;if(!el)return;let disposed=false;const measure=()=>{if(disposed)return;const main=el.querySelector('.screen-main') as HTMLElement,copy=el.querySelector('.screen-copy') as HTMLElement;if(!main||!copy)return;const style=getComputedStyle(main),available=main.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);setFit(Math.min(1,Math.max(.12,available/Math.max(1,copy.offsetHeight))));};measure();const observer=new ResizeObserver(measure);observer.observe(el);const copy=el.querySelector('.screen-copy');if(copy)observer.observe(copy);document.fonts?.ready.then(measure);document.fonts?.addEventListener('loadingdone',measure);return()=>{disposed=true;observer.disconnect();document.fonts?.removeEventListener('loadingdone',measure);};},[slide.title,slide.subtitle,slide.footer,slide.eyebrow,slide.kind,slide.items,slide.nominees,slide.illustration,slide.font,slide.secondaryFont,slide.titleScale]);
 const [clock,setClock]=useState('');useEffect(()=>{const update=()=>setClock(new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Madrid'}));update();const t=setInterval(update,15000);return()=>clearInterval(t);},[]);
 const animate=board.animation&&motion&&!mini,ambient=board.ambient??'dust',intensity=board.intensity??'balanced';
 const titleEffect=animate?(board.titleEffect??'write'):'none';let word=0;
 return <div ref={root} className={`screen theme-${slide.theme} font-${slide.font??'chalk'} secondary-${slide.secondaryFont??'hand'} intensity-${intensity} ${mini?'is-mini':''} ${animate?'animated':''} ${board.artMotion===false?'still-art':''} ${board.drawIllustration!==false?'drawing':''} ${board.backgroundMotion!==false?'photo-motion':''} ${slide.background?'has-background':''} ${slide.illustration==='none'?'no-art':''}`}>
 {slide.background&&<div className="screen-photo" style={{backgroundImage:`url("${apiURL(slide.background)}")`}}/>}
 <div className="chalk-grain"/>
 {board.frame!==false&&<div className="premium-frame" aria-hidden="true"><i/><i/><i/><i/><span>✧</span></div>}
 {animate&&ambient!=='none'&&<Particles kind={ambient} intensity={intensity}/>}
 <div className="screen-top"><span className="screen-brand">{board.brand&&<svg viewBox="0 0 22 22" aria-hidden="true"><path d="m11 1 2.4 7.6L21 11l-7.6 2.4L11 21l-2.4-7.6L1 11l7.6-2.4Z" fill="currentColor"/></svg>}{board.brand}</span><span className="screen-occasion">{labels.tagline}</span>{board.showClock&&<span className="screen-clock">{clock}</span>}</div>
 <div key={slide.id} className={`screen-main kind-${slide.kind} transition-${animate?board.transition:'none'}`}>
 <div className="screen-copy" style={{transform:fit<1?`scale(${fit})`:undefined,transformOrigin:'left center'}}>{slide.eyebrow&&<div className="screen-eyebrow"><span/>{slide.eyebrow}</div>}<h2 className={`title-${titleEffect} ${slide.title.length>100?'long-title':slide.title.length>65?'medium-title':''}`} style={{fontSize:`${titleSize(slide)}cqw`}}>{slide.title.split(/(\s+)/).map((part,i)=>/\s/.test(part)?part:<span key={i} className="title-word" style={{'--word-delay':`${Math.min(word++*.09,2.8)}s`} as CSSProperties}>{part}</span>)}</h2>{slide.subtitle&&<p className="screen-subtitle">{slide.subtitle}</p>}
 {slide.kind==='menu'&&<div className="screen-menu">{slide.items.map((item,i)=><div className="menu-line" key={i} style={{'--item-delay':`${i*.16+.25}s`} as CSSProperties}><div><strong>{item.name}</strong>{item.detail&&<small>{item.detail}</small>}</div><b>{item.price}</b></div>)}</div>}
 {slide.kind==='awards'&&<><Trophy className="awards-emblem" strokeWidth={1.1} aria-hidden="true"/><ol className="screen-nominees" aria-label="Nominados al premio">{(slide.nominees??[]).map((nominee,i)=><li className="nominee-card" key={i} style={{'--item-delay':`${i*.16+.25}s`} as CSSProperties}><span className="nominee-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><strong>{nominee.name}</strong>{nominee.detail&&<p>{nominee.detail}</p>}</div></li>)}</ol></>}
 {slide.kind==='countdown'&&<Countdown target={slide.target} labels={labels}/>}
 {slide.footer&&<><div className="screen-rule"/><div className="screen-note">{slide.footer}</div></>}</div>
 {slide.illustration!=='none'&&slide.kind!=='menu'&&slide.kind!=='awards'&&<div className="screen-art">{slide.illustration==='wine'?<WineArt/>:<SparkleArt/>}{labels.artCaption&&<div className="art-caption">{labels.artCaption}</div>}</div>}
 </div>
 <div className="screen-bottom"><span>{labels.bottom}</span>{board.showProgress!==false&&<><div className="screen-dots">{board.slides.map((s,i)=><i key={s.id} className={i===index?'current':''}/>)}</div><span>{String(index+1).padStart(2,'0')} / {String(board.slides.length).padStart(2,'0')}</span></>}</div>
 {board.tickerEnabled&&board.ticker&&<div className="screen-ticker"><div><span>✦ &nbsp; {board.ticker} &nbsp; </span><span aria-hidden="true">✦ &nbsp; {board.ticker} &nbsp; </span></div></div>}
 </div>;
}
