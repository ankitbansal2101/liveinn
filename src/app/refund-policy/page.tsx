import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { LegalShell } from "@/components/layout/LegalShell";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Security deposit refund process, deduction conditions, advance rent refund policy and dispute resolution at Liveinn Apartments.",
  alternates: { canonical: `${SITE.url}/refund-policy` },
};

export default function RefundPage() {
  return (
    <LegalShell title="Refund Policy" updated="20 April 2026">
      <h2>Security Deposit Refund</h2>
      <p>The security deposit (equivalent to 2 months&apos; rent) is fully refundable provided all of the following conditions are met at the time of vacating:</p>
      <ul>
        <li>A written 30-day notice period has been served via email to {SITE.complaintsEmail} after the completion of the lock-in period.</li>
        <li>All outstanding electricity and utility bills have been cleared in full.</li>
        <li>No damage has been caused to property, furniture, fixtures or common areas beyond normal wear and tear.</li>
        <li>All keys and access cards have been returned.</li>
        <li>The room has been vacated in a clean condition.</li>
      </ul>
      <p>Refunds will be processed within 7 working days of a verified clean exit via bank transfer or UPI to the resident&apos;s registered account.</p>
      <h2>Non-Refundable Situations</h2>
      <ul>
        <li>Early vacating before the lock-in period ends without mutual written agreement</li>
        <li>Eviction due to violation of house rules (e.g. visitor policy, property damage)</li>
        <li>Outstanding utility bills that remain unpaid at the time of exit</li>
        <li>Cost of repairing or replacing damaged property exceeding the deposit</li>
      </ul>
      <h2>Advance Rent Refund</h2>
      <p>The first month&apos;s rent paid at the time of booking is non-refundable once the resident has moved in. If a booking is cancelled before move-in with more than 7 days&apos; notice, 50% of the first month&apos;s rent will be refunded. Cancellations within 7 days of the scheduled move-in date are non-refundable.</p>
      <h2>Deductions from Deposit</h2>
      <p>Liveinn reserves the right to deduct from the security deposit the cost of unpaid utility bills, repair or replacement of damaged items, professional cleaning if the room is not left in acceptable condition, and unreturned keys or access cards. An itemised deduction statement will be provided to the resident before or at the time of deposit refund.</p>
      <h2>Process for Requesting Refund</h2>
      <ul>
        <li>Send a notice email to {SITE.complaintsEmail} at least 30 days before your planned move-out date.</li>
        <li>Clear all outstanding utility bills before or on the last day of stay.</li>
        <li>Ensure the room and common areas are clean and undamaged.</li>
        <li>Return all keys and access cards to the property manager on or before the last day.</li>
        <li>Provide your bank account details (account number, IFSC, UPI ID) for the refund transfer.</li>
      </ul>
      <h2>Disputes</h2>
      <p>If you disagree with any deduction from your security deposit, please raise the dispute within 7 days of receiving the refund statement by emailing {SITE.email}. We will review and respond within 5 working days.</p>
      <h2>Contact</h2>
      <p>{SITE.legalName}, {SITE.address.full}. Email: {SITE.email} | WhatsApp: {SITE.phoneDisplay}</p>
    </LegalShell>
  );
}
