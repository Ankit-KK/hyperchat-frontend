'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, AudioLines, Check, MessageSquare, MonitorPlay } from 'lucide-react';
import Overlay from '@/components/Overlay';
import { sounds } from '@/lib/config';
import { assetPath } from '@/lib/paths';
import type { DemoProps } from '../types';
import { defaults } from './config';
import StreamPreview, { StreamFrame, type StreamCue } from './StreamPreview';
import './styles.css';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

export default function CreatorEdition({ settings }: DemoProps) {
  const creator = String(settings.creator).trim() || defaults.creator;
  const minimum = Number(settings.minimum);
  const [amountDraft, setAmountDraft] = useState<number | null>(null);
  const [mode, setMode] = useState<'text' | 'sound'>('text');
  const [message, setMessage] = useState('');
  const [soundId, setSoundId] = useState(sounds[0].id);
  const [previewOpen, setPreviewOpen] = useState(false);
  const draftAudio = useRef<HTMLAudioElement>(null);
  const [checkout, setCheckout] = useState<'review' | 'complete' | null>(null);
  const amount = amountDraft ?? minimum;
  const sound = sounds.find(item => item.id === soundId) ?? sounds[0];

  const cue: StreamCue = {
    kind: mode,
    content: mode === 'sound' ? sound.title : message.trim() || 'That last round was unreal!',
    amount: currency.format(Number.isFinite(amount) && amount > 0 ? amount : minimum),
    soundFile: mode === 'sound' ? sound.file : undefined,
  };

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === 'text' && !message.trim()) {
      const field = event.currentTarget.elements.namedItem('message') as HTMLTextAreaElement;
      field.setCustomValidity('Write a message for the creator.');
      field.reportValidity();
      return;
    }
    draftAudio.current?.pause();
    setCheckout('review');
  }

  return (
    <main className="creator-edition">
      <header className="ce-header"><strong>HyperChat</strong><span>Interactive demo</span></header>
      <div className="ce-spread">
        <section className="ce-profile" aria-labelledby="ce-creator">
          <img className="ce-photo" src={assetPath('/assets/studio.webp')} alt="" />
          <div className="ce-identity">
            <h1 id="ce-creator">{creator}</h1>
            <p>{settings.tagline}</p>
          </div>
          <div className="ce-profile-frame" aria-hidden="true">
            <StreamFrame cue={cue} />
          </div>
          <button type="button" className="ce-preview-trigger" aria-label="Preview on stream"
            onClick={() => {
              draftAudio.current?.pause();
              setPreviewOpen(true);
            }}>
            <MonitorPlay size={19} aria-hidden="true" />
            <span>Preview</span>
          </button>
        </section>

        <section className="ce-compose" aria-labelledby="ce-title">
          <h2 id="ce-title">Send an interaction</h2>
          <form onSubmit={review}>
            <div className="ce-modes" role="group" aria-label="Interaction type">
              <button type="button" aria-pressed={mode === 'text'} onClick={() => setMode('text')}>
                <MessageSquare size={17} aria-hidden="true" /> Message
              </button>
              <button type="button" aria-pressed={mode === 'sound'} onClick={() => setMode('sound')}>
                <AudioLines size={17} aria-hidden="true" /> HyperSound
              </button>
            </div>

            {mode === 'text' ? (
              <div className="ce-draft">
                <label htmlFor="ce-message">Your message</label>
                <textarea id="ce-message" name="message" rows={3} required maxLength={200}
                  aria-describedby="ce-count" placeholder="What would you say on stream?"
                  value={message} onChange={event => {
                    event.target.setCustomValidity('');
                    setMessage(event.target.value);
                  }} />
                <span id="ce-count">{message.length} / 200 characters</span>
              </div>
            ) : (
              <div className="ce-draft">
                <label htmlFor="ce-sound">Choose a sound</label>
                <select id="ce-sound" value={soundId} onChange={event => setSoundId(event.target.value)}>
                  {sounds.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
                </select>
                <audio ref={draftAudio} key={sound.id} src={sound.file} controls preload="none" aria-label={'Preview ' + sound.title} />
              </div>
            )}

            <div className="ce-amount-control">
              <label htmlFor="ce-amount">Amount <span>INR</span></label>
              <input id="ce-amount" type="number" value={Number.isFinite(amount) ? amount : ''}
                min={minimum} max={50000} step={1} required inputMode="numeric"
                onChange={event => setAmountDraft(event.currentTarget.valueAsNumber)}
                aria-describedby="ce-minimum" />
            </div>
            <div className="ce-presets" role="group" aria-label="Suggested amounts">
              {[1, 2, 5].map(multiplier => {
                const preset = minimum * multiplier;
                return <button key={preset} type="button" aria-pressed={amount === preset}
                  onClick={() => setAmountDraft(preset)}>{currency.format(preset)}</button>;
              })}
            </div>
            <p id="ce-minimum">Minimum {currency.format(minimum)}. Checkout is simulated.</p>
            <button className="ce-action" type="submit">
              Review interaction
              <span className="ce-action-total">
                {Number.isFinite(amount) && amount > 0 && currency.format(amount)}
                <ArrowUpRight size={19} aria-hidden="true" />
              </span>
            </button>
          </form>
        </section>
      </div>
      {previewOpen && (
        <Overlay title="On-stream preview"
          description={mode === 'text' && !message.trim()
            ? 'Try a sample message. Your draft stays as it is.'
            : 'See how this interaction would appear on a stream.'}
          onClose={() => setPreviewOpen(false)}>
          <StreamPreview cue={cue} />
        </Overlay>
      )}
      {checkout && (
        <Overlay title={checkout === 'review' ? 'Review interaction' : 'Demo complete'}
          onClose={() => setCheckout(null)}>
          {checkout === 'review' ? (
            <>
              <div className="ce-receipt"><span>For {creator}</span><strong>{currency.format(amount)}</strong></div>
              <p className="ce-receipt-detail">{mode === 'text' ? message.trim() : sound.title}</p>
              <button className="ce-action" onClick={() => setCheckout('complete')}>Simulate checkout</button>
            </>
          ) : (
            <>
              <p className="ce-receipt-detail"><Check size={18} aria-hidden="true" /> The simulation is complete. No payment was taken.</p>
              <button className="ce-action" onClick={() => setCheckout(null)}>Back to the page</button>
            </>
          )}
        </Overlay>
      )}
    </main>
  );
}
