import { useEffect, useRef, useState } from 'react';

export type DonationType = 'text' | 'voice' | 'sound' | 'media';

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', rate: 1 },
  { code: 'USD', symbol: '$', rate: 0.012 },
  { code: 'EUR', symbol: '€', rate: 0.011 },
];

export const SOUNDS = [
  { id: 'airhorn', label: 'Airhorn', emoji: '📯' },
  { id: 'bruh', label: 'Bruh', emoji: '😐' },
  { id: 'wow', label: 'Wow', emoji: '✨' },
  { id: 'clap', label: 'Clap', emoji: '👏' },
];

export interface MockConfig {
  minText: number;
  minVoice: number;
  minSound: number;
  minMedia: number;
  messageMax: number;
}

export function useDonationMock(cfg: MockConfig) {
  const [type, setType] = useState<DonationType>('text');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [message, setMessage] = useState('');
  const [sound, setSound] = useState<string | null>(null);
  const [media, setMedia] = useState<{ url: string; name: string; kind: 'image' | 'video' } | null>(null);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'processing' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  const cur = CURRENCIES.find(c => c.code === currency) ?? CURRENCIES[0];
  const amountNum = parseFloat(amount) || 0;
  const inr = amountNum / cur.rate;
  const maxSeconds = inr >= 300 ? 18 : inr >= 150 ? 14 : inr >= 80 ? 10 : 8;
  const points = Math.floor(inr / 10);

  const minFor = (t: DonationType) =>
    Math.max(1, Math.round((t === 'voice' ? cfg.minVoice : t === 'sound' ? cfg.minSound : t === 'media' ? cfg.minMedia : cfg.minText) * cur.rate));

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  useEffect(() => { if (media) return () => URL.revokeObjectURL(media.url); }, [media]);

  const stopTimer = () => { if (timer.current) { window.clearInterval(timer.current); timer.current = null; } };

  const pickType = (t: DonationType) => {
    stopTimer();
    setType(t); setAmount(String(minFor(t))); setMessage(''); setSound(null); setMedia(null);
    setSeconds(0); setRecording(false); setError(null);
  };

  const toggleRecord = () => {
    if (recording) { stopTimer(); setRecording(false); return; }
    setSeconds(0); setRecording(true);
    timer.current = window.setInterval(() => {
      setSeconds(s => {
        if (s + 1 >= maxSeconds) { stopTimer(); setRecording(false); return maxSeconds; }
        return s + 1;
      });
    }, 1000);
  };

  const pickFile = (file: File | null) => {
    if (!file) return;
    setMedia({ url: URL.createObjectURL(file), name: file.name, kind: file.type.startsWith('video') ? 'video' : 'image' });
  };

  const submit = () => {
    const min = minFor(type);
    if (!name.trim()) { setError('Enter your name first.'); return; }
    if (!amountNum || amountNum < min) { setError(`Minimum for ${type} is ${cur.symbol}${min}.`); return; }
    if (type === 'voice' && seconds < 1) { setError('Record a voice message first.'); return; }
    if (type === 'sound' && !sound) { setError('Pick a sound first.'); return; }
    if (type === 'media' && !media) { setError('Attach a media file first.'); return; }
    setError(null); setPhase('processing');
    window.setTimeout(() => setPhase('done'), 900);
  };

  const reset = () => {
    stopTimer();
    setPhase('idle'); setName(''); setAmount(''); setMessage(''); setSound(null); setMedia(null);
    setSeconds(0); setRecording(false); setType('text'); setError(null);
  };

  return {
    type, pickType, name, setName, amount, setAmount, currency, setCurrency, cur,
    message, setMessage, sound, setSound, media, setMedia, pickFile,
    recording, seconds, maxSeconds, toggleRecord, phase, error, submit, reset,
    minFor, amountNum, inr, points,
  };
}
