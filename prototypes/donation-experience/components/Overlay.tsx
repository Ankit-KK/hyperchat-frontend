'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
export default function Overlay({ title, description, children, onClose, onBack }: { title:string; description?:string; children:React.ReactNode; onClose:()=>void; onBack?:()=>void }) {
  const ref=useRef<HTMLDialogElement>(null); const [closing,setClosing]=useState(false); const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const close=()=>{ if(closing)return; setClosing(true); timer.current=setTimeout(onClose,180); };
  useEffect(()=>{ const node=ref.current!; const previous=document.activeElement as HTMLElement|null; const old=document.body.style.overflow; document.body.style.overflow='hidden'; node.showModal(); return ()=>{ if(timer.current)clearTimeout(timer.current); node.close(); document.body.style.overflow=old; previous?.focus(); }; },[]);
  useEffect(()=>{ ref.current?.querySelector<HTMLElement>('[data-overlay-heading]')?.focus(); },[title]);
  return <dialog ref={ref} aria-labelledby="overlay-title" aria-describedby={description?'overlay-description':undefined} className={`overlay ${closing?'closing':''}`} onKeyDown={e=>{
      if(e.key!=='Tab')return;
      const items=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), audio[controls], [tabindex="0"]')).filter(el=>el.tabIndex>=0&&el.getClientRects().length>0);
      const first=items[0],last=items[items.length-1];
      if(!first){e.preventDefault();return;}
      const focused=document.activeElement;
      if(e.shiftKey&&(focused===first||!items.includes(focused as HTMLElement))){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(focused===last||!items.includes(focused as HTMLElement))){e.preventDefault();first.focus();}
    }} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
    <section className="overlay-inner"><div className="sheet-grip"/><header className="overlay-header"><div className="flex items-center gap-3">{onBack&&<button className="icon-button" aria-label="Back" onClick={onBack}><ArrowLeft size={20}/></button>}<h2 id="overlay-title" tabIndex={-1} data-overlay-heading>{title}</h2></div><button className="icon-button" aria-label="Close dialog" onClick={close}><X size={20}/></button></header>{description&&<p className="overlay-description" id="overlay-description">{description}</p>}<div className="overlay-body">{children}</div></section>
  </dialog>;
}
