import { usePartnerReducedMotion } from "../partners/usePartnerReducedMotion";
// Adapted from the owner's pinned-card HowItWorks component.
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Pin } from "lucide-react";

const steps = [
  { title: "Apply", description: "Tell us about your organization and the creators you represent." },
  { title: "Get approved", description: "HyperChat manually reviews your application and agrees your partnership terms." },
  { title: "Invite new creators", description: "Once available, approved partners receive unique invitation links. HyperChat reviews each creator and normal verification still applies." },
  { title: "Earn with HyperChat", description: "Earn agreed commissions on eligible interactions. Submit a service invoice once your approved threshold is reached." },
];
export default function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null), reduced = usePartnerReducedMotion();
  const visible = useInView(ref, { once: true, amount: .15 });
  return <ol ref={ref} className="partner-process">
    {steps.map((step, index) => <li key={step.title} className="partner-process-step">
      <article className="partner-process-paper"><Pin className="partner-paper-pin" size={23} strokeWidth={1.3} aria-hidden="true" /><span className="partner-step-number" aria-hidden="true">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>
      {index < steps.length - 1 && <svg className="partner-process-connector" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 0 20 C 50 20 50 80 100 80" fill="none" stroke="var(--sand)" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" /><motion.path d="M 0 20 C 50 20 50 80 100 80" fill="none" stroke="var(--copper)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" initial={false} animate={{ pathLength: reduced || visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : index * .25 }} /></svg>}
    </li>)}
  </ol>;
}
