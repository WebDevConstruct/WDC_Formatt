// app/(legal)/cookies/page.tsx
import { LEGAL } from "@/lib/legal";
import { Section, Toc } from "@components/legal/Section";
import CookiePreferences from "@/app/components/cookie/CookiePreferences";

export const metadata = { title: "Cookie Policy | WDC Formatt" };

const toc = [
  { id: "what", title: "What cookies are" },
  { id: "types", title: "Cookies we use" },
  { id: "choices", title: "Your choices" },
  { id: "thirdparty", title: "Third parties" },
  { id: "contact", title: "Contact" },
];

export default function CookiesPage() {
  return (
    <div  className="">
      <h1>Cookie Policy</h1>
      <p className="text-stone">Last updated: {LEGAL.updated}</p>
      <Toc items={toc} />

      <Section id="what" title="1. What cookies are">
        <p>Cookies and similar technologies, such as local storage, are small pieces of data a website saves on your device. We use them to keep you signed in, protect the service, remember your choices and, only if you agree, understand how the product is used.</p>
      </Section>

      <Section id="types" title="2. Cookies we use">
        <table>
          <thead><tr><th>Category</th><th>Purpose</th><th>Examples</th><th>Consent</th></tr></thead>
          <tbody>
            <tr><td><strong>Strictly necessary</strong></td><td>Sign-in sessions, security, fraud prevention, load balancing</td><td>Authentication session cookies [CONFIRM NAMES], CSRF tokens</td><td>Not required</td></tr>
            <tr><td><strong>Preferences</strong></td><td>Remember your cookie choice and workspace state, such as drafts held in your browser</td><td><code>wdc_cookie_choice</code>, workspace local storage</td><td>Not required where strictly needed to deliver a feature you asked for; otherwise yes</td></tr>
            <tr><td><strong>Analytics</strong></td><td>Understand usage to improve the product</td><td>[ONLY IF YOU ADD ANALYTICS]</td><td>Required: accept or reject</td></tr>
          </tbody>
        </table>
        <p>We do not use advertising cookies. We do not use any optional cookies for under-18 users. [CONFIRM IN IMPLEMENTATION]</p>
      </Section>

      <Section id="choices" title="3. Your choices">
        <p>Optional cookies are off until you accept them. You can change your choice here at any time, and you can also block cookies in your browser settings, although blocking necessary cookies may stop sign-in from working.</p>
        <CookiePreferences />
      </Section>

      <Section id="thirdparty" title="4. Third parties">
        <p>Our authentication provider (Clerk) sets necessary cookies to manage your session. [LIST ANY OTHER THIRD PARTY THAT SETS COOKIES.]</p>
      </Section>

      <Section id="contact" title="5. Contact">
        <p>Questions about cookies: <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. See also our <a href="/privacy">Privacy Policy</a>.</p>
      </Section>
    </div>
  );
}