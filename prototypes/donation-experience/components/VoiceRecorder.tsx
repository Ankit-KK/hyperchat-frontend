'use client';
import { assetPath } from '@/lib/paths';
import { useEffect, useRef, useState } from 'react';
import { Mic, Square, RotateCcw, Trash2, Check, AudioLines } from 'lucide-react';
export type Voice = { url:string; seconds:number; sample?:boolean };
type Session = { stream:MediaStream; recorder:MediaRecorder; context:AudioContext|null; frame:number; interval:ReturnType<typeof setInterval>|null; seconds:number };
function release(session:Session){
 session.stream.getTracks().forEach(t=>t.stop());cancelAnimationFrame(session.frame);
 if(session.interval)clearInterval(session.interval);
 if(session.context?.state!=='closed')void session.context?.close();
}
export default function VoiceRecorder({voice,setVoice,done}:{voice:Voice|null;setVoice:(v:Voice|null)=>void;done:()=>void}){
 const [phase,setPhase]=useState<'idle'|'requesting'|'recording'|'stopping'>('idle');const [seconds,setSeconds]=useState(0);const [error,setError]=useState('');const [levels,setLevels]=useState<number[]>(Array(32).fill(4));
 const session=useRef<Session|null>(null);const active=useRef(true);const busy=useRef(false);
 useEffect(()=>{active.current=true;return()=>{active.current=false;const s=session.current;if(s){s.recorder.onstop=null;if(s.recorder.state==='recording')s.recorder.stop();release(s);}session.current=null;};},[]);
 const stop=()=>{const s=session.current;if(s?.recorder.state==='recording'){setPhase('stopping');s.recorder.stop();}};
 const start=async()=>{
  if(busy.current)return;busy.current=true;setError('');setPhase('requesting');
  let media:MediaStream|null=null;
  try{
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error('unsupported');
   media=await navigator.mediaDevices.getUserMedia({audio:true});
   if(!active.current){media.getTracks().forEach(t=>t.stop());return;}
   const rec=new MediaRecorder(media);const s:Session={stream:media,recorder:rec,context:null,frame:0,interval:null,seconds:0};session.current=s;const chunks:BlobPart[]=[];
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   rec.onstop=()=>{
    release(s);
    if(session.current!==s||!active.current)return;
    const blob=new Blob(chunks,{type:rec.mimeType});
    if(blob.size)setVoice({url:URL.createObjectURL(blob),seconds:Math.max(1,s.seconds)});
    session.current=null;busy.current=false;setPhase('idle');setLevels(Array(32).fill(4));
   };
   rec.start();setPhase('recording');setSeconds(0);
   s.interval=setInterval(()=>{s.seconds++;setSeconds(s.seconds);if(s.seconds>=30&&rec.state==='recording'){setPhase('stopping');rec.stop();}},1000);
   // Recording still works if an audio analyser is unavailable.
   try{
    const ctx=new AudioContext();s.context=ctx;const analyser=ctx.createAnalyser();analyser.fftSize=128;ctx.createMediaStreamSource(media).connect(analyser);const data=new Uint8Array(analyser.frequencyBinCount);let last=0;
    const tick=(now:number)=>{if(!active.current||session.current!==s)return;if(now-last>32){analyser.getByteFrequencyData(data);setLevels(Array.from({length:32},(_,i)=>Math.max(4,data[i]*.25)));last=now;}s.frame=requestAnimationFrame(tick);};s.frame=requestAnimationFrame(tick);
   }catch{/* The MediaRecorder does not depend on the waveform analyser. */}
  }catch{
   media?.getTracks().forEach(t=>t.stop());busy.current=false;
   if(active.current){setPhase('idle');setError('Microphone unavailable. Allow microphone access in your browser, or try the local sample below.');}
  }
 };
 const recording=phase==='recording'||phase==='stopping';const pending=phase==='requesting'||phase==='stopping';
 return <div className="voice-panel"><div className={`waveform ${recording?'recording':''}`} aria-hidden="true">{levels.map((h,i)=><span key={i} style={{height:`${h}px`}}/>)}</div><p className="record-time">0:{String(recording?seconds:voice?.seconds||0).padStart(2,'0')} <span>/ 0:30</span></p><p className="muted text-center">{recording?'Recording your voice. Make it yours.':voice?'Your voice, ready for the stream.':'Say it in your own voice.'}</p>{error&&<p role="alert" className="notice">{error}</p>}{voice&&!recording&&<audio className="audio-player" src={voice.url} controls preload="metadata"/>}<div className="record-actions">{recording?<button className="primary" disabled={pending} onClick={stop}><Square size={17}/>{pending?'Finishing recording…':'Stop recording'}</button>:<button className="primary" disabled={pending} onClick={()=>void start()}>{voice?<RotateCcw size={17}/>:<Mic size={17}/>} {pending?'Requesting microphone…':voice?'Record again':'Start recording'}</button>}{voice&&!recording&&<button className="icon-button" disabled={pending} aria-label="Delete recording" onClick={()=>setVoice(null)}><Trash2 size={19}/></button>}</div>{!recording&&!voice&&<button disabled={pending} className="text-button sample-button" onClick={()=>{setError('');setVoice({url:assetPath('/assets/sample.wav'),seconds:3,sample:true});}}><AudioLines size={16}/> Try a local audio sample</button>}{voice?.sample&&<p className="fine text-center">Demo tones, not a recorded voice.</p>}{voice&&!recording&&<button disabled={pending} className="secondary full" onClick={done}><Check size={17}/> Use this recording</button>}<p className="fine text-center mt-5">Stays in this browser. Nothing is uploaded.</p></div>;
}
