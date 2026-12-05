'use client';

import React, { useMemo } from 'react';
import { Heart, MessageCircle, Mic, Volume2, ImagePlus, Gamepad2, Check, Sparkles, X, Upload } from 'lucide-react';
import { validate } from './config';
import { useDonationMock, CURRENCIES, SOUNDS, type DonationType } from '../_shared/useDonationMock';
import './styles.css';

const HUES: Record<DonationType, string> = { text: '#38bdf8', voice: '#a78bfa', sound: '#fb7185', media: '#34d399' };
const ICONS: Record<DonationType, React.ElementType> = { text: MessageCircle, voice: Mic, sound: Volume2, media: ImagePlus };
const LABELS: Record<DonationType, string> = { text: 'TEXT', voice: 'VOICE', sound: 'SOUND', media: 'MEDIA' };

export default function Page({ settings }: { settings: Record<string, unknown> }) {
  const s = validate(settings);
  const d = useDonationMock({ minText: s.minText, minVoice: s.minVoice, minSound: s.minSound, minMedia: s.minMedia, messageMax: s.messageMax });
  const petals = useMemo(() => Array.from({ length: s.petals }, (_, i) => ({
    x: `${(i * 8.3 + 4) % 96}%`, sz: `${8 + ((i * 5) % 10)}px`, du: `${12 + ((i * 3) % 9)}s`, de: `${-((i * 1.9) % 15)}s`,
  })), [s.petals]);
  const hearts = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    x: `${(i * 12.5 + 6) % 94}%`, sz: `${13 + ((i * 4) % 14)}px`, du: `${14 + ((i * 2.5) % 10)}s`, de: `${-((i * 2.3) % 16)}s`,
    c: i % 3 === 0 ? s.bloom : i % 3 === 1 ? s.sky : '#a78bfa',
  })), [s.bloom, s.sky]);
  const initials = s.creatorName.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'SG';
  const pct = s.messageMax > 0 ? (d.message.length / s.messageMax) * 100 : 0;
  const barColor = pct > 90 ? '#fb7185' : pct > 70 ? '#fbbf24' : s.sky;

  return (
    <div
      className={`demo-sky-garden sg-${s.mood}`}
      style={{ '--sg-sky': s.sky, '--sg-bloom': s.bloom, '--sg-bright': s.brightness / 100, '--sg-glass': s.glass / 100 } as React.CSSProperties}
    >
      <div className="sg-bg" aria-hidden="true" />
      <div className="sg-watermark" aria-hidden="true">{s.creatorName}</div>
      {petals.map((p, i) => (
        <span key={`p${i}`} className="sg-petal" aria-hidden="true" style={{ '--x': p.x, '--s': p.sz, '--d': p.du, '--delay': p.de } as React.CSSProperties} />
      ))}
      {s.hearts && hearts.map((h, i) => (
        <span key={`h${i}`} className="sg-heart" aria-hidden="true" style={{ '--x': h.x, '--s': h.sz, '--d': h.du, '--delay': h.de, '--c': h.c } as React.CSSProperties}>
          <Heart strokeWidth={2.2} />
        </span>
      ))}

      <div className="sg-shell">
        <div className="sg-card">
          <div className="sg-hero">
            <div className="sg-avatar"><span>{initials}</span></div>
            <div className="sg-hero-text">
              <h1 className="sg-name">{s.creatorName} <Heart /></h1>
              <span className="sg-tag"><Gamepad2 /> {s.tagline}</span>
            </div>
            {s.live && <span className="sg-live"><i />LIVE</span>}
          </div>

          {d.phase === 'done' ? (
            <div className="sg-done" role="status">
              <span className="sg-done-check"><Check /></span>
              <h2>You&apos;re on the board!</h2>
              <p>{d.name} sent {d.cur.symbol}{d.amountNum} as {LABELS[d.type].toLowerCase()}.</p>
              <p className="sg-done-points"><Sparkles /> +{d.points} reward points (mock)</p>
              <button type="button" className="sg-cta" onClick={d.reset}>Send another</button>
            </div>
          ) : (
            <form className="sg-body" onSubmit={e => { e.preventDefault(); d.submit(); }}>
              <div>
                <label className="sg-lbl" htmlFor="sg-name">Your name</label>
                <input id="sg-name" className="sg-input" value={d.name} onChange={e => d.setName(e.target.value)} placeholder="Enter your name" required />
              </div>

              <div>
                <span className="sg-lbl">Donation type</span>
                <div className="sg-types" role="group" aria-label="Donation type">
                  {(Object.keys(HUES) as DonationType[]).map(t => {
                    const Icon = ICONS[t];
                    return (
                      <button key={t} type="button" aria-pressed={d.type === t} onClick={() => d.pickType(t)}
                        className={`sg-tab${d.type === t ? ' sg-on' : ''}`} style={{ '--tab-c': HUES[t] } as React.CSSProperties}>
                        <span className="sg-tab-face">
                          <Icon /><b>{LABELS[t]}</b>
                          <small>{d.cur.symbol}{d.minFor(t)}+</small>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="sg-lbl" htmlFor="sg-amount">Amount</label>
                <div className="sg-amt">
                  <select className="sg-cur" aria-label="Currency" value={d.currency} onChange={e => d.setCurrency(e.target.value)}>
                    {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>)}
                  </select>
                  <input id="sg-amount" className="sg-input" type="number" min={1} value={d.amount} onChange={e => d.setAmount(e.target.value)} placeholder="0" required />
                </div>
              </div>

              <div className="sg-div" aria-hidden="true"><Heart /></div>

              {d.type === 'text' && (
                <div className="sg-fu">
                  <div className="sg-row">
                    <label className="sg-lbl" htmlFor="sg-msg">Message</label>
                    <span className="sg-count" style={{ color: barColor }}>{d.message.length}/{s.messageMax}</span>
                  </div>
                  <textarea id="sg-msg" className="sg-input sg-ta" rows={2} maxLength={s.messageMax} value={d.message} onChange={e => d.setMessage(e.target.value)} placeholder="Your message (optional)" />
                  <div className="sg-cbar"><i style={{ width: `${pct}%`, background: barColor }} /></div>
                </div>
              )}

              {d.type === 'voice' && (
                <div className="sg-panel sg-fu" style={{ '--tab-c': HUES.voice } as React.CSSProperties}>
                  <div className="sg-row">
                    <button type="button" className={`sg-rec${d.recording ? ' sg-rec-on' : ''}`} onClick={d.toggleRecord} aria-pressed={d.recording}>
                      {d.recording ? <X /> : <Mic />} {d.recording ? 'Stop' : 'Record'}
                    </button>
                    <span className="sg-count">{d.seconds}s / {d.maxSeconds}s</span>
                  </div>
                  <div className={`sg-wave${d.recording ? ' sg-wave-on' : ''}`} aria-hidden="true">
                    {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />)}
                  </div>
                  <p className="sg-note">Mock recorder — nothing is uploaded.</p>
                </div>
              )}

              {d.type === 'sound' && (
                <div className="sg-panel sg-fu" style={{ '--tab-c': HUES.sound } as React.CSSProperties}>
                  <span className="sg-lbl">Pick a sound</span>
                  <div className="sg-sounds" role="group" aria-label="Sounds">
                    {SOUNDS.map(so => (
                      <button key={so.id} type="button" aria-pressed={d.sound === so.id} onClick={() => d.setSound(so.id)}
                        className={`sg-sound${d.sound === so.id ? ' sg-on' : ''}`}>
                        <span aria-hidden="true">{so.emoji}</span>{so.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {d.type === 'media' && (
                <div className="sg-panel sg-fu" style={{ '--tab-c': HUES.media } as React.CSSProperties}>
                  <span className="sg-lbl">Media upload</span>
                  {d.media ? (
                    <div className="sg-media">
                      {d.media.kind === 'video'
                        ? <video src={d.media.url} controls muted playsInline />
                        : <img src={d.media.url} alt={d.media.name} />}
                      <div className="sg-row">
                        <span className="sg-note">{d.media.name}</span>
                        <button type="button" className="sg-rec" onClick={() => d.setMedia(null)}><X /> Remove</button>
                      </div>
                    </div>
                  ) : (
                    <label className="sg-upload">
                      <Upload /> Choose image or video
                      <input type="file" accept="image/*,video/*" className="sg-sr" onChange={e => d.pickFile(e.target.files?.[0] ?? null)} />
                    </label>
                  )}
                  <p className="sg-note">Stays in this browser tab only.</p>
                </div>
              )}

              <div className="sg-rewards"><Sparkles /> Earn {d.points} reward points
                <span className="sg-perks"><i>Badge</i><i>Shoutout</i><i>Emote</i></span>
              </div>

              {d.error && <p className="sg-error" role="alert">{d.error}</p>}

              <button type="submit" className="sg-cta" disabled={d.phase === 'processing'}>
                {d.phase === 'processing' ? <><span className="sg-spin" /> Processing…</> : <><Heart /> {s.ctaLabel} {d.cur.symbol}{d.amount || '0'}</>}
              </button>
              <p className="sg-fine">Demo only — no real payment is processed.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
