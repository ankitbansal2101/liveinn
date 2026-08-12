import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { LegalShell } from "@/components/layout/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Liveinn Apartments collects, uses and protects personal data.",
  alternates: { canonical: `${SITE.url}/privacy-policy` },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="20 April 2026">
      <h2>1. Information We Collect</h2>
      <p>When you use our website or contact us, we may collect the following personal information:</p>
      <ul>
        <li>Name and mobile number (submitted via our booking form or WhatsApp)</li>
        <li>Email address (if provided directly)</li>
        <li>Browsing data collected via Google Tag Manager, Google Analytics and Cloudflare (IP address, pages visited, device type, approximate location)</li>
        <li>Identification documents submitted during the tenancy process (Aadhar, PAN, employee ID)</li>
      </ul>
      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>Respond to booking enquiries and schedule property visits</li>
        <li>Manage tenancy agreements and resident records</li>
        <li>Improve our website and understand how users interact with it</li>
        <li>Send relevant communications about your stay (e.g. maintenance, billing)</li>
        <li>Comply with legal obligations</li>
      </ul>
      <h2>3. Sharing of Information</h2>
      <p>We do not sell, rent or trade your personal information to third parties. We may share information with:</p>
      <ul>
        <li>Google (Analytics and Ads) for website analytics and advertising measurement</li>
        <li>Cloudflare for website security and performance</li>
        <li>Legal authorities if required by law</li>
      </ul>
      <h2>4. Cookies & Tracking</h2>
      <p>Our website uses cookies and tracking technologies via Google Tag Manager and Cloudflare to measure website traffic, ad performance and user behaviour. By using our website, you consent to this usage. You may disable cookies in your browser settings, though some website features may not function correctly.</p>
      <h2>5. Data Retention</h2>
      <p>We retain personal data for as long as necessary to fulfil the purposes described in this policy, or as required by law. Tenancy records are typically retained for 3 years after the end of a tenancy.</p>
      <h2>6. Your Rights</h2>
      <p>You have the right to request access to, correction of, or deletion of your personal data held by us. To exercise these rights, please contact us at {SITE.email} or via WhatsApp at {SITE.phoneDisplay}.</p>
      <h2>7. Security</h2>
      <p>We take reasonable measures to protect your personal information from unauthorised access, alteration, disclosure or destruction. Our website is served over HTTPS. Sensitive documents are stored securely and access is restricted to authorised staff only.</p>
      <h2>8. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised &quot;Last updated&quot; date. Continued use of our website after changes constitutes acceptance of the updated policy.</p>
      <h2>9. Contact</h2>
      <p>{SITE.legalName}<br />{SITE.address.full}<br />Email: {SITE.email} Phone: {SITE.phoneDisplay}</p>
    </LegalShell>
  );
}
