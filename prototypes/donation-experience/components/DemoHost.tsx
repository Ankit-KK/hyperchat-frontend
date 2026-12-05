'use client';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { demos } from '@/demos/registry';
import { basePath } from '@/lib/paths';
import { useBrowserSettings } from '@/lib/use-browser-settings';
export default function DemoHost({slug,preview=false}:{slug:string;preview?:boolean}){
 const demo=demos[slug];
 const {settings,setSettings,ready,storageNotice,reset}=useBrowserSettings(`hyperchat:demo:${slug}:v${demo.version}`,demo.defaults,demo.validate);
 const [embedded,setEmbedded]=useState(false);const [mobile,setMobile]=useState(false);const frame=useRef<HTMLIFrameElement>(null);const current=useRef(settings);current.current=settings;
 const url=`${basePath}/demos/${slug}/`;const send=()=>frame.current?.contentWindow?.postMessage({type:'demo-settings',slug,settings:current.current},location.origin);
 useEffect(()=>{if(ready)send();},[settings,ready]);
 useEffect(()=>{
  setEmbedded(new URLSearchParams(location.search).has('embed'));
  const receive=(e:MessageEvent)=>{
   if(e.origin!==location.origin||e.data?.slug!==slug)return;
   if(preview&&e.source===frame.current?.contentWindow&&e.data.type==='demo-ready')send();
   if(!preview&&window.parent!==window&&e.source===window.parent&&e.data.type==='demo-settings')setSettings(demo.validate(e.data.settings));
  };
  window.addEventListener('message',receive);
  if(!preview&&window.parent!==window)window.parent.postMessage({type:'demo-ready',slug},location.origin);
  return()=>window.removeEventListener('message',receive);
 },[slug,preview,demo,setSettings]);
 const Page=demo.Page,Controls=demo.Controls;
 if(!ready)return <p role="status" style={{padding:24}}>Loading your demo settings…</p>;
 if(!preview)return <>{!embedded&&<nav className="demo-lab-bar"><a href={`${basePath}/demos/`}>All demos</a><a href={`${url}preview/`}>Customize this page</a></nav>}{storageNotice&&<p role="status">{storageNotice}</p>}<Page settings={settings}/></>;
 return <div className="studio"><aside className="studio-sidebar"><header><h1>{demo.title}</h1></header><p className="studio-intro">Saved in this browser. Other visitors get their own settings.</p><Controls settings={settings} update={(key,value)=>setSettings(s=>demo.validate({...s,[key]:value}))}/><button className="studio-reset" onClick={reset}>Reset this demo</button><p className="fine" role="status">{storageNotice||'Settings saved in this browser.'}</p><a className="text-button" href={`${basePath}/demos/`}>All demos</a></aside><section className="studio-view"><header className="studio-toolbar"><div className="viewport-buttons"><button aria-pressed={!mobile} onClick={()=>setMobile(false)}>Desktop</button><button aria-pressed={mobile} onClick={()=>setMobile(true)}>Mobile</button></div><a href={url} target="_blank" rel="noreferrer">Open viewer <ArrowUpRight size={15}/></a></header><div className={`device-frame ${mobile?'mobile':'desktop'}`}><iframe ref={frame} title={`${demo.title} preview`} src={`${url}?embed=1`} onLoad={send}/></div></section></div>;
}
