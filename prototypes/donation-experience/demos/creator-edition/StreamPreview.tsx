'use client';

import { useEffect, useRef, useState } from 'react';
import { AudioLines, MessageSquare, Play } from 'lucide-react';
import { assetPath } from '@/lib/paths';

const studioImage = assetPath('/assets/studio.webp');

export type StreamCue = {
  kind: 'text' | 'sound';
  content: string;
  amount: string;
  soundFile?: string;
};

export function StreamFrame({ cue, replay = 0 }: { cue: StreamCue; replay?: number }) {
  const Icon = cue.kind === 'sound' ? AudioLines : MessageSquare;

  return (
    <figure className="ce-stream-frame">
      <img src={studioImage} alt="" />
      <div key={replay} className={replay ? 'ce-stream-cue ce-stream-cue-enter' : 'ce-stream-cue'}>
        <span className="ce-stream-icon"><Icon size={18} aria-hidden="true" /></span>
        <div className="ce-stream-copy">
          <div className="ce-stream-meta">
            <span>{cue.kind === 'sound' ? 'HyperSound' : 'Viewer message'}</span>
            <strong>{cue.amount}</strong>
          </div>
          <p>{cue.content}</p>
        </div>
      </div>
    </figure>
  );
}

export default function StreamPreview({ cue }: { cue: StreamCue }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [replay, setReplay] = useState(0);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  async function playAlert() {
    setReplay(count => count + 1);
    setAudioError(false);
    if (audio.current) {
      audio.current.currentTime = 0;
      try {
        await audio.current.play();
      } catch {
        setAudioError(true);
      }
    }
  }

  return (
    <>
      <StreamFrame cue={cue} replay={replay} />
      {cue.soundFile && <audio ref={audio} src={cue.soundFile} preload="none" />}
      <button type="button" className="ce-action" onClick={playAlert}>
        {replay ? 'Replay alert' : 'Play alert'} <Play size={17} aria-hidden="true" />
      </button>
      {audioError && <p role="status" className="ce-receipt-detail">Audio couldn’t play. Try replaying the alert.</p>}
    </>
  );
}
