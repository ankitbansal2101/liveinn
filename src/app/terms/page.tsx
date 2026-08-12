import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { LegalShell } from "@/components/layout/LegalShell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "House rules, notice period, deposit conditions, visitor policy, utility billing and damage policy for Liveinn residents.",
  alternates: { canonical: `${SITE.url}/terms` },
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions" updated="20 April 2026 · Applicable to all residents of Liveinn Apartments, Powai & Andheri East, Mumbai.">
      <h2>1. Visitor Policy</h2>
      <p>Visitors are strictly not permitted inside any Liveinn property at any time. Violation of this rule will result in immediate checkout without any refund of the current month&apos;s rent. This policy applies to all residents without exception.</p>
      <h2>2. Property Damage</h2>
      <p>Any damage to the property or goods caused by a resident will result in a penalty proportional to the cost of repair or replacement. This amount will be deducted from the security deposit. In cases where damage exceeds the deposit, the resident will be liable for the difference.</p>
      <h2>3. Utility Bills</h2>
      <p>All utility bills (electricity, cable etc.) are separate from the monthly rent and must be cleared by the 2nd of each month. Failure to clear outstanding bills by this date will attract a penalty and interest of up to 12% per annum on the overdue amount. Unpaid utility bills will not be adjusted against the security deposit and must be cleared before move-out for smooth deposit release.</p>
      <h2>4. Notice Period</h2>
      <p>Residents are required to serve a 30-day written notice period after completing the lock-in period for smooth release of the security deposit. Notice must be communicated via email to {SITE.complaintsEmail}. Verbal notice will not be accepted.</p>
      <h2>5. Security Deposit</h2>
      <p>The security deposit is equivalent to 2 months&apos; rent and is fully refundable subject to: (a) serving the required notice period, (b) all utility bills being cleared, (c) no damage to property or goods, and (d) keys/access cards being returned. Refunds will be processed within 7 working days of a clean exit.</p>
      <h2>6. Complaints & Maintenance</h2>
      <p>All complaints and maintenance requests must be raised via email to {SITE.complaintsEmail}. Liveinn commits to responding to all complaints promptly. Complaints raised verbally without email confirmation may not be actioned.</p>
      <h2>7. House Rules</h2>
      <ul>
        <li>Residents must maintain cleanliness in rooms and common areas at all times.</li>
        <li>Noise levels must be kept to a minimum, especially between 11 PM and 7 AM.</li>
        <li>Alcohol consumption is not permitted in common areas.</li>
        <li>Residents are responsible for the safekeeping of their personal belongings. Liveinn is not liable for theft or loss of personal property.</li>
        <li>Cooking in rooms (except using common kitchen facilities) is not permitted.</li>
        <li>Sub-letting of rooms is strictly prohibited.</li>
      </ul>
      <h2>8. Early Termination</h2>
      <p>If a resident vacates before the lock-in period ends, the security deposit will be forfeited. The resident will also be liable for rent for the remainder of the lock-in period unless a mutually agreed exception is made in writing.</p>
      <h2>9. Governing Law</h2>
      <p>These Terms & Conditions are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.</p>
      <h2>10. Amendments</h2>
      <p>Liveinn reserves the right to amend these Terms & Conditions at any time. Residents will be notified of material changes with reasonable notice. Continued occupancy after notification constitutes acceptance of the updated terms.</p>
      <h2>11. Contact</h2>
      <p>{SITE.legalName}, {SITE.address.full}. Email: {SITE.email} | Phone: {SITE.phoneDisplay}</p>
    </LegalShell>
  );
}
