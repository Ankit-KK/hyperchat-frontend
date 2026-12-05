'use client';

import React, { useMemo } from 'react';
import { Heart, MessageCircle, Mic, Volume2, ImagePlus, Check, Sparkles, X, Upload, Zap } from 'lucide-react';
import { validate } from './config';
import { useDonationMock, CURRENCIES, SOUNDS, type DonationType } from '../_shared/useDonationMock';
import './styles.css';

const HUES: Record<DonationType, string> = { text: '#38bdf8', voice: '#a78bfa', sound: '#fb7185', media: '#fbbf24' };
const ICONS: Record<DonationType, React.ElementType> = { text: MessageCircle, voice: Mic, sound: Volume2, media: ImagePlus };
const LABELS: Record<DonationType, string> = { text: 'TEXT', voice: 'VOICE', sound: 'SOUND', media: 'MEDIA' };

export default function Page({ settings }: { settings: Record<string, unknown> }) {
  const s = validate(settings);
  const d = useDonationMock({ minText: s.minText, minVoice: s.minVoice, minSound: s.minSound, minMedia: s.minMedia, messageMax: s.messageMax });
  const sparks = useMemo(() => Array.from({ length: s.sparks }, (_, i) => ({
    x: `${(i * 10.7 + 5) % 95}%`, y: `${(i * 17.3 + 8) % 88}%`, du: `${2.4 + ((i * 0.7) % 3)}s`, de: `${-((i * 0.9) % 4)}s`,
  })), [s.sparks]);
  const initials = s.creatorName.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'NA';
  const pct = s.messageMax > 0 ? (d.message.length / s.messageMax) * 100 : 0;
  const barColor = pct > 90 ? '#fb7185' : pct > 70 ? '#fbbf24' : s.primary;

  return (
    <div className="demo-night-arena" style={{ '--na-p': s.primary, '--na-s': s.secondary, '--na-glow': s.glow / 100, '--na-w': `${s.cardWidth}px` } as React.CSSProperties}>
      <div className="na-bg" aria-hidden="true" />
      {s.grid && <div className="na-floor" aria-hidden="true" />}
      <div className="na-scan" aria-hidden="true" />
      <div className="na-watermark" aria-hidden="true">{s.creatorName}</div>
      {sparks.map((p, i) => (
        <span key={i} className="na-spark" aria-hidden="true" style={{ '--x': p.x, '--y': p.y, '--d': p.du, '--delay': p.de } as React.CSSProperties} />
      ))}

      <div className="na-shell">
        <div className="na-card">
          <span className="na-corner tl" aria-hidden="true" /><span className="na-corner tr" aria-hidden="true" />
          <span className="na-corner bl" aria-hidden="true" /><span className="na-corner br" aria-hidden="true" />
          <div className="na-head">
            <div className="na-avatar"><span>{initials}</span></div>
            <div className="na-hero-text">
              <h1 className="na-name">{s.creatorName}</h1>
              <span className="na-tag"><Zap /> {s.tagline}</span>
            </div>
            {s.live && <span className="na-live"><i />LIVE</span>}
          </div>

          {d.phase === 'done' ? (
            <div className="na-done" role="status">
              <span className="na-done-check"><Check /></span>
              <h2>SUPPORT LOGGED</h2>
              <p>{d.name} · {d.cur.symbol}{d.amountNum} · {LABELS[d.type]}</p>
              <p className="na-done-points"><Sparkles /> +{d.points} reward points (mock)</p>
              <button type="button" className="na-cta" onClick={d.reset}>Send another</button>
            </div>
          ) : (
            <form className="na-body" onSubmit={e => { e.preventDefault(); d.submit(); }}>
              <div>
                <label className="na-lbl" htmlFor="na-name">Your name</label>
                <input id="na-name" className="na-input" value={d.name} onChange={e => d.setName(e.target.value)} placeholder="Enter your name" required />
              </div>

              <div>
                <span className="na-lbl">Donation type</span>
                <div className="na-types" role="group" aria-label="Donation type">
                  {(Object.keys(HUES) as DonationType[]).map(t => {
                    const Icon = ICONS[t];
                    return (
                      <button key={t} type="button" aria-pressed={d.type === t} onClick={() => d.pickType(t)}
                        className={`na-tab${d.type === t ? ' na-on' : ''}`} style={{ '--tab-c': HUES[t] } as React.CSSProperties}>
                        <span className="na-tab-face"><Icon /><b>{LABELS[t]}</b><small>{d.cur.symbol}{d.minFor(t)}+</small></span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="na-lbl" htmlFor="na-amount">Amount</label>
                <div className="na-amt">
                  <select className="na-cur" aria-label="Currency" value={d.currency} onChange={e => d.setCurrency(e.target.value)}>
                    {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>)}
                  </select>
                  <input id="na-amount" className="na-input" type="number" min={1} value={d.amount} onChange={e => d.setAmount(e.target.value)} placeholder="0" required />
                </div>
              </div>

              <div className="na-div" aria-hidden="true" />

              {d.type === 'text' && (
                <div className="na-fu">
                  <div className="na-row">
                    <label className="na-lbl" htmlFor="na-msg">Message</label>
                    <span className="na-count" style={{ color: barColor }}>{d.message.length}/{s.messageMax}</span>
                  </div>
                  <textarea id="na-msg" className="na-input na-ta" rows={2} maxLength={s.messageMax} value={d.message} onChange={e => d.setMessage(e.target.value)} placeholder="Your message (optional)" />
                  <div className="na-cbar"><i style={{ width: `${pct}%`, background: barColor }} /></div>
                </div>
              )}

              {d.type === 'voice' && (
                <div className="na-panel na-fu" style={{ '--tab-c': HUES.voice } as React.CSSProperties}>
                  <div className="na-row">
                    <button type="button" className={`na-rec${d.recording ? ' na-rec-on' : ''}`} onClick={d.toggleRecord} aria-pressed={d.recording}>
                      {d.recording ? <X /> : <Mic />} {d.recording ? 'Stop' : 'Record'}
                    </button>
                    <span className="na-count">{d.seconds}s / {d.maxSeconds}s</span>
                  </div>
                  <div className={`na-wave${d.recording ? ' na-wave-on' : ''}`} aria-hidden="true">
                    {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />)}
                  </div>
                  <p className="na-note">Mock recorder — nothing is uploaded.</p>
                </div>
              )}

              {d.type === 'sound' && (
                <div className="na-panel na-fu" style={{ '--tab-c': HUES.sound } as React.CSSProperties}>
                  <span className="na-lbl">Pick a sound</span>
                  <div className="na-sounds" role="group" aria-label="Sounds">
                    {SOUNDS.map(so => (
                      <button key={so.id} type="button" aria-pressed={d.sound === so.id} onClick={() => d.setSound(so.id)}
                        className={`na-sound${d.sound === so.id ? ' na-on' : ''}`}>
                        <span aria-hidden="true">{so.emoji}</span>{so.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {d.type === 'media' && (
                <div className="na-panel na-fu" style={{ '--tab-c': HUES.media } as React.CSSProperties}>
                  <span className="na-lbl">Media upload</span>
                  {d.media ? (
                    <div className="na-media">
                      {d.media.kind === 'video' ? <video src={d.media.url} controls muted playsInline /> : <img src={d.media.url} alt={d.media.name} />}
                      <div className="na-row">
                        <span className="na-note">{d.media.name}</span>
                        <button type="button" className="na-rec" onClick={() => d.setMedia(null)}><X /> Remove</button>
                      </div>
                    </div>
                  ) : (
                    <label className="na-upload">
                      <Upload /> Choose image or video
                      <input type="file" accept="image/*,video/*" className="na-sr" onChange={e => d.pickFile(e.target.files?.[0] ?? null)} />
                    </label>
                  )}
                  <p className="na-note">Stays in this browser tab only.</p>
                </div>
              )}

              <div className="na-rewards"><Sparkles /> Earn {d.points} reward points
                <span className="na-perks"><i>Badge</i><i>Shoutout</i><i>Emote</i></span>
              </div>

              {d.error && <p className="na-error" role="alert">{d.error}</p>}

              <button type="submit" className="na-cta" disabled={d.phase === 'processing'}>
                {d.phase === 'processing' ? <><span className="na-spin" /> PROCESSING…</> : <><Heart /> {s.ctaLabel} {d.cur.symbol}{d.amount || '0'}</>}
              </button>
              <p className="na-fine">Demo only — no real payment is processed.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
