import { usePartnerReducedMotion } from "../partners/usePartnerReducedMotion";
// Adapted from the owner's AnimatedBeam integration component.
// Measured endpoints and animated paths retained; no third-party logos or glow.
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, UserRound, Pause, Play } from "lucide-react";
import hcLogo from "../../assets/brand/hc-intro.svg";

interface AnimatedBeamProps {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  active?: boolean;
  delay?: number;
}
export function AnimatedBeam({ containerRef, fromRef, toRef, curvature = 0, active = false, delay = 0 }: AnimatedBeamProps) {
  const [geometry, setGeometry] = useState({ width: 1, height: 1, path: "" });
  const update = useCallback(() => {
    const container = containerRef.current, from = fromRef.current, to = toRef.current;
    if (!container || !from || !to) return;
    const c = container.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const x1 = a.left - c.left + a.width / 2, y1 = a.top - c.top + a.height / 2;
    const x2 = b.left - c.left + b.width / 2, y2 = b.top - c.top + b.height / 2;
    setGeometry({ width: c.width, height: c.height, path: `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 - curvature} ${x2} ${y2}` });
  }, [containerRef, fromRef, toRef, curvature]);
  useEffect(() => {
    let frame = 0, disposed = false;
    const measure = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(measure);
    [containerRef.current, fromRef.current, toRef.current].forEach(node => { if (node) observer.observe(node); });
    window.addEventListener("resize", measure);
    void document.fonts.ready.then(() => { if (!disposed) measure(); });
    measure();
    return () => { disposed = true; observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("resize", measure); };
  }, [update, containerRef, fromRef, toRef]);
  return <svg className="partner-beam" viewBox={`0 0 ${geometry.width} ${geometry.height}`} aria-hidden="true">
    <path d={geometry.path} fill="none" stroke="currentColor" strokeWidth="1" />
    {active && <motion.path d={geometry.path} fill="none" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray=".12 .88" initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 3.6, delay, repeat: Infinity, ease: "linear" }} />}
  </svg>;
}

export default function PartnerNetwork() {
  const container = useRef<HTMLDivElement>(null), agency = useRef<HTMLDivElement>(null), hub = useRef<HTMLDivElement>(null);
  const creator1 = useRef<HTMLDivElement>(null), creator2 = useRef<HTMLDivElement>(null), creator3 = useRef<HTMLDivElement>(null);
  const visible = useInView(container, { amount: .15 });
  const reduced = usePartnerReducedMotion();
  const [paused, setPaused] = useState(false), [hidden, setHidden] = useState(document.hidden);
  useEffect(() => { const change = () => setHidden(document.hidden); document.addEventListener("visibilitychange", change); return () => document.removeEventListener("visibilitychange", change); }, []);
  const active = visible && !reduced && !paused && !hidden;
  return <figure className="partner-network">
    <div className="partner-network-stage" ref={container} role="img" aria-label="Illustration: an agency connects through HyperChat to three new creators. These are not actual partner affiliations.">
      <div className="partner-network-agency"><div className="partner-network-node" ref={agency}><Building2 size={30} strokeWidth={1.3} /></div><span>Your agency</span></div>
      <div className="partner-network-hub"><div className="partner-network-node" ref={hub}><img src={hcLogo} alt="" width="90" height="70" /></div><span>HyperChat</span></div>
      {[creator1, creator2, creator3].map((ref, index) => <div className={`partner-network-creator partner-network-creator-${index}`} key={index}><div className="partner-network-node" ref={ref}><UserRound size={26} strokeWidth={1.3} /></div><span>New creator</span></div>)}
      <AnimatedBeam containerRef={container} fromRef={agency} toRef={hub} active={active} />
      {[creator1, creator2, creator3].map((ref, index) => <AnimatedBeam key={index} containerRef={container} fromRef={hub} toRef={ref} curvature={(1 - index) * 32} active={active} delay={1 + index * .3} />)}
    </div>
    <figcaption><span>One connection. More possibilities.<small>Illustrative network · every creator is reviewed.</small></span><button type="button" aria-pressed={paused} title={reduced ? "Animation is off for your reduced-motion preference" : paused ? "Play animation" : "Pause animation"} disabled={!!reduced} onClick={() => setPaused(value => !value)} aria-label={paused ? "Play network animation" : "Pause network animation"}>{paused || reduced ? <Play size={15} /> : <Pause size={15} />}</button></figcaption>
  </figure>;
}
