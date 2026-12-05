'use client';
import { useEffect, useState } from 'react';
/** Only visual configuration belongs here. Never persist viewer messages or recordings. */
export function useBrowserSettings<T>(key:string, defaults:T, validate:(value:unknown)=>T) {
  const [settings,setSettings]=useState<T>(defaults);
  const [ready,setReady]=useState(false);
  const [storageNotice,setStorageNotice]=useState('');
  useEffect(()=>{
    const read=()=>{
      try { const raw=localStorage.getItem(key); setSettings(raw?validate(JSON.parse(raw)):defaults); }
      catch { setSettings(defaults); setStorageNotice('Saved settings could not be read. Using defaults.'); }
    };
    read();setReady(true);
    const sync=(event:StorageEvent)=>{if(event.key===key||event.key===null)read();};
    window.addEventListener('storage',sync);
    return()=>window.removeEventListener('storage',sync);
  },[key,defaults,validate]);
  useEffect(()=>{
    if(!ready)return;
    try { localStorage.setItem(key,JSON.stringify(settings));setStorageNotice(''); }
    catch { setStorageNotice('Browser storage is unavailable or full. These changes will last only for this visit.'); }
  },[settings,key,ready]);
  return {settings,setSettings,ready,storageNotice,reset:()=>setSettings(defaults)};
}
