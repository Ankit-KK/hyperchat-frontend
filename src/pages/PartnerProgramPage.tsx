import { ArrowDown, ArrowUpRight, Plus, Building2, Gamepad2, UsersRound, Network, Globe2, Radio, Mic2, AudioLines, Image, ShieldCheck, MonitorPlay, Handshake } from "lucide-react";
import PartnerNetwork from "../components/ui/animated-beam-integration";
import HowItWorks from "../components/ui/how-it-works";
import PartnerApplication from "../components/partners/PartnerApplication";
import PartnerEcosystem from "../components/partners/PartnerEcosystem";
import "./PartnerProgramPage.css";

const audiences = [
  { icon: Building2, title: "Creator agencies", copy: "Bring your roster a more interactive way to connect with their audiences." },
  { icon: Gamepad2, title: "Esports organizations", copy: "Help your players and live personalities build connections beyond the match." },
  { icon: UsersRound, title: "Talent managers", copy: "Support the creators you represent with new ways to make every stream count." },
  { icon: Network, title: "Creator networks", copy: "Introduce emerging creators to tools that put their communities in the conversation." },
];
const capabilities = [
  { icon: Globe2, title: "International participation", copy: "International agencies can apply. Payment availability is enabled country by country." },
  { icon: Radio, title: "Interactions that reach the stream", copy: "Messages and real-time OBS alerts bring viewers into the live moment." },
  { icon: Mic2, title: "Their words. Their voice.", copy: "Text-to-speech and viewers’ own recorded voice messages offer distinct ways to participate." },
  { icon: AudioLines, title: "Sound with personality", copy: "Custom sounds and soundboards give creators more ways to shape their stream." },
  { icon: Image, title: "Moments worth showing", copy: "Images and GIFs add a visual dimension to audience interactions." },
  { icon: ShieldCheck, title: "Creators keep control", copy: "Moderation and safety controls help creators decide what reaches their broadcast." },
  { icon: MonitorPlay, title: "A home for each creator", copy: "Creator pages and tools support a recognizable presence. V2 dashboard access is planned." },
  { icon: Handshake, title: "An agreed opportunity", copy: "Approved partners can earn commissions under individually agreed terms when the program launches." },
];
const benefits = [
  ["A dedicated workspace", "A planned partner dashboard for your organization’s creator relationships."],
  ["Invitations, organized", "Unique invitations and affiliation management for eligible new creators."],
  ["Earnings you can follow", "Tracking for eligible agency earnings and individually agreed commissions."],
  ["A clear payment process", "Service invoices, verification and manual approval before payments are processed."],
];
const faqs = [
  ["Who can apply to become a HyperChat partner?", "Anyone can apply when applications open. The program is designed for creator agencies, esports organizations, talent managers and creator networks. Every application is reviewed; applying does not guarantee approval."],
  ["Can international agencies apply?", "Yes. International agencies can apply. Payment availability is enabled country by country and depends on the applicable verification and payment requirements."],
  ["How are agencies approved?", "HyperChat manually reviews each application and determines eligibility. Approved organizations receive their individual terms before participating. Applications are not open on this preview page."],
  ["Can I invite creators who already use HyperChat?", "No. Partner invitations are for new creators only. Each invited creator must be approved by HyperChat and complete normal onboarding."],
  ["How are partner commissions calculated?", "HyperChat determines the agreed commission for eligible interactions made to affiliated creators. Commissions are funded from HyperChat’s existing platform share, not an additional creator deduction. Eligibility and calculation details are set out in the individual agreement."],
  ["Is there a fixed commission percentage?", "No public fixed rate applies. HyperChat administrators determine rates individually. Private creator and partner agreements are not published."],
  ["How do agencies receive payments?", "Agencies submit a service invoice once their eligible balance reaches the approved threshold. Payments require verification and approval and are manually reviewed and processed. They are not automatic."],
  ["Is there a minimum invoice amount?", "An approved threshold applies to each partnership. HyperChat communicates that threshold in the partner’s terms; no universal minimum is advertised here."],
  ["Do creators need to complete HyperChat verification?", "Yes. Every creator is reviewed by HyperChat and must complete the normal verification and onboarding requirements. A partner invitation does not bypass those checks."],
];

export default function PartnerProgramPage() {
  return <div className="partner-page">
    <section className="partner-hero" aria-labelledby="partner-title">
      <div className="partner-hero-copy"><p className="partner-page-name">HyperChat Partner Program</p><h1 id="partner-title">Grow your creators.<br /><em>Grow with HyperChat.</em></h1><p className="partner-hero-description">You bring the talent. We bring more ways to connect. Help your creators turn audience participation into live moments—and build a new opportunity for your organization.</p>
        <div className="partner-hero-actions"><a href="#partner-application" className="button ivory">Become a partner <ArrowUpRight size={18} aria-hidden="true" /></a><a href="#partner-benefits" className="partner-text-link">Explore benefits <ArrowDown size={16} aria-hidden="true" /></a></div><p className="partner-launch-note"><span aria-hidden="true" />Program preview · applications opening later</p>
      </div><PartnerNetwork />
      <div className="partner-hero-foot"><span>Built for the people behind the creators.</span><nav aria-label="Partner page sections"><a href="#partner-how">How it works</a><a href="#partner-commission">Commission</a><a href="#partner-faq">FAQs</a><a href="#partner-application">Application <ArrowDown size={14} aria-hidden="true" /></a></nav></div>
    </section>

    <section id="partner-fit" className="partner-fit partner-section" aria-labelledby="partner-fit-title"><div className="partner-section-heading"><h2 id="partner-fit-title">Good talent deserves<br /><em>good company.</em></h2><p>Whether you guide one creator or a growing roster, there’s a place to start a conversation.</p></div><div className="partner-audiences">{audiences.map(({ icon: Icon, title, copy }) => <article key={title}><Icon size={27} strokeWidth={1.25} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section id="partner-benefits" className="partner-section partner-capabilities" aria-labelledby="partner-benefits-title"><div className="partner-section-heading"><h2 id="partner-benefits-title">More than a message.<br /><em>More for your creators.</em></h2><p>Build on HyperChat’s creator interaction tools. Explore the product today; partner-specific access and workflows are planned.</p></div><div className="partner-capability-list">{capabilities.map(({ icon: Icon, title, copy }) => <article key={title}><Icon size={21} strokeWidth={1.3} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div><a className="partner-text-link" href="/features">Explore the interactive product previews <ArrowUpRight size={16} aria-hidden="true" /></a></section>

    <section id="partner-how" className="partner-section partner-how" aria-labelledby="partner-how-title"><div className="partner-section-heading"><h2 id="partner-how-title">A shared journey.<br /><em>Four simple steps.</em></h2><p>The planned path from first introduction to an approved partnership. Human review stays part of the process.</p></div><HowItWorks /></section>

    <section className="partner-section partner-workspace" aria-labelledby="partner-workspace-title"><div><span className="partner-status">Planned capabilities</span><h2 id="partner-workspace-title">Your people.<br />A clearer picture.</h2><p>A partner workspace designed around relationships, invitations and earnings. These tools are planned and are not available on this website yet.</p></div><dl>{benefits.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl></section>

    <section id="partner-commission" className="partner-section partner-commission" aria-labelledby="partner-commission-title"><div className="partner-commission-heading"><Handshake size={36} strokeWidth={1.1} aria-hidden="true" /><h2 id="partner-commission-title">Earn through your<br /><em>creators’ success.</em></h2></div><div className="partner-commission-copy"><p className="partner-lead">A share of our share.<br />Not an extra cost to your creators.</p><p>Partner commissions are individually determined by HyperChat and funded from HyperChat’s existing platform share. Partner commissions do not increase the creator’s standard platform deduction.</p><ul><li>The creator’s total platform deduction never exceeds 11%.</li><li>No public fixed agency commission rate or guaranteed earnings.</li><li>Eligible balances, service invoices, verification and approval are required. Payments are manually processed.</li></ul></div></section>

    <PartnerEcosystem />

    <section id="partner-faq" className="partner-section partner-faq" aria-labelledby="partner-faq-title"><div><h2 id="partner-faq-title">Before we<br /><em>begin.</em></h2><p>The details that make a partnership work.</p><a className="partner-text-link" href="mailto:ankit@hyperchat.space">Ask the team <ArrowUpRight size={16} aria-hidden="true" /></a></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus className="partner-faq-symbol" size={18} strokeWidth={1.5} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>

    <section id="partner-application" className="partner-section partner-application" aria-labelledby="partner-application-title"><div className="partner-application-heading"><h2 id="partner-application-title">Let’s get<br /><em>introduced.</em></h2><p>Explore what we’ll ask about your organization. Applications are not open yet, and checking the form does not apply to the program.</p><p>Every application and every creator will be reviewed by HyperChat.</p></div><PartnerApplication /></section>
    <section className="partner-close" aria-labelledby="partner-close-title"><h2 id="partner-close-title">The next chapter<br />is better <em>together.</em></h2><p>Let’s build the future of creator monetization together.</p><a href="#partner-application" className="button ivory">Apply to become a partner <ArrowUpRight size={18} aria-hidden="true" /></a><small>Preview the application · submissions are not open</small></section>
  </div>;
}
