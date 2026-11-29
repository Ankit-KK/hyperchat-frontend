export interface PartnerEcosystemData { activeApprovedAgencies: number; verifiedAt: string }
/** No fabricated count, loading zero or public directory. Supply verified API data later. */
export default function PartnerEcosystem({ data }: { data?: PartnerEcosystemData | null }) {
  if (!data || !Number.isSafeInteger(data.activeApprovedAgencies) || data.activeApprovedAgencies < 0 || !Number.isFinite(Date.parse(data.verifiedAt))) return null;
  return <section className="partner-ecosystem" aria-label="Partner ecosystem"><p><strong>{data.activeApprovedAgencies.toLocaleString("en-IN")}</strong> approved, active partner agencies</p><p>Verified <time dateTime={data.verifiedAt}>{new Date(data.verifiedAt).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric" })}</time></p></section>;
}
