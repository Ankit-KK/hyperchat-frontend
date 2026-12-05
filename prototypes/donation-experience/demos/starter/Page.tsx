'use client';
import { useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { readableInk } from '@/lib/config';
import type { DemoProps } from '../types';
import './styles.css';
/** Paste your new page here. Keep the settings prop and default export. */
export default function StarterPage({settings}:DemoProps){
 const [clicked,setClicked]=useState(false);
 return <section className="demo-starter" style={{'--demo-accent':settings.accent,'--demo-ink':readableInk(String(settings.accent)),'--demo-radius':`${settings.radius}px`} as CSSProperties}>
  <div className="demo-starter-signature">hyperchat<span>.</span></div>
  <div className="demo-starter-content"><h1>{String(settings.title)}</h1><p>{String(settings.description)}</p><button onClick={()=>setClicked(true)}>Try an interaction <ArrowUpRight size={20}/></button><p className="demo-starter-status" role="status">{clicked?'It works. Your next interaction can go here.':'A local demo. No backend connection.'}</p></div>
  <footer>Built to experiment. Designed to be yours.</footer>
 </section>;
}
