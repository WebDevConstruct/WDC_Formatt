// app/(legal)/privacy/page.tsx
import { LEGAL } from "@/lib/legal";
import { Section, Toc } from "@components/legal/Section";

export const metadata = { title: "Privacy Policy | WDC Formatt" };

const toc = [
  { id: "who", title: "Who we are" },
  { id: "collect", title: "What we collect" },
  { id: "why", title: "Why we use it and our lawful basis" },
  { id: "minors", title: "Under-18 users and guardians" },
  { id: "share", title: "Who we share it with" },
  { id: "transfers", title: "International transfers" },
  { id: "retention", title: "How long we keep it" },
  { id: "rights", title: "Your rights" },
  { id: "security", title: "Security" },
  { id: "cookies", title: "Cookies" },
  { id: "complaints", title: "Contact and complaints" },
  { id: "changes", title: "Changes" },
];

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="text-stone">Last updated: {LEGAL.updated}</p>

      <div className="rounded-xl border border-brand-gold/40 bg-brand-sand/50 p-5 text-sm">
        <p className="font-bold">In short</p>
        <p>We collect only what we need to run your account and personalise your study experience: your email, username, department, level and date of birth, plus the documents and prompts you give us. We do not sell your data. If you are under 18, a parent or guardian has to approve your account. You can ask us to see, fix or delete your data at any time.</p>
      </div>

      <Toc items={toc} />

      <Section id="who" title="1. Who we are">
        <p>{LEGAL.company}, {LEGAL.address}, is the data controller for {LEGAL.product}. Contact: <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. Data protection officer: {LEGAL.dpo}.</p>
      </Section>

      <Section id="collect" title="2. What we collect">
        <ul>
          <li><strong>Account data:</strong> email address, username, and sign-in details handled by our authentication provider.</li>
          <li><strong>Academic profile:</strong> university, department, level, and the academic session in which you confirmed your level.</li>
          <li><strong>Date of birth:</strong> used to confirm eligibility and to apply protections for under-18 users.</li>
          <li><strong>Guardian details (under-18 only):</strong> your guardian's email and their response.</li>
          <li><strong>Content you provide:</strong> prompts, uploaded documents, generated drafts, versions and PDFs.</li>
          <li><strong>Usage and technical data:</strong> generation counts, plan details, device and browser information, and a hashed form of your IP address for security and consent records.</li>
          <li><strong>Consent records:</strong> which version of our Terms, Privacy Policy and cookie choices you accepted, and when.</li>
        </ul>
      </Section>

      <Section id="why" title="3. Why we use it and our lawful basis">
        <table>
          <thead><tr><th>Purpose</th><th>Data</th><th>Lawful basis</th></tr></thead>
          <tbody>
            <tr><td>Create and run your account</td><td>Account data</td><td>Contract</td></tr>
            <tr><td>Generate documents and cite sources</td><td>Prompts, uploads, profile</td><td>Contract</td></tr>
            <tr><td>Personalise by department and level; track the academic calendar</td><td>Academic profile</td><td>Contract / legitimate interest</td></tr>
            <tr><td>Verify age and protect minors</td><td>Date of birth, guardian details</td><td>Legal obligation / legitimate interest</td></tr>
            <tr><td>Keep proof of what you agreed to</td><td>Consent records</td><td>Legitimate interest / legal obligation</td></tr>
            <tr><td>Security and abuse prevention</td><td>Technical data</td><td>Legitimate interest</td></tr>
            <tr><td>Optional analytics</td><td>Cookie data</td><td>Consent</td></tr>
          </tbody>
        </table>
        <p>[LAWYER TO CONFIRM: lawful basis assigned to each purpose.]</p>
      </Section>

      <Section id="minors" title="4. Under-18 users and guardians">
        <p>Under Nigerian data protection law, a person under 18 is a child, and we must obtain a parent or guardian's consent for processing that depends on consent. We therefore ask for a guardian's email at sign-up and restrict certain features until the guardian responds. A guardian may withdraw consent and ask us to delete the account at any time by emailing <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. We do not use under-18 data for advertising.</p>
      </Section>

      <Section id="share" title="5. Who we share it with">
        <p>We use service providers to run {LEGAL.product}. They process data on our instructions:</p>
        <ul>
          <li>Authentication and user management: Clerk.</li>
          <li>Database hosting: Neon (PostgreSQL).</li>
          <li>Hosting and delivery: Vercel.</li>
          <li>File storage and search infrastructure: Cloudflare (R2, Vectorize, AI Search).</li>
          <li>AI model providers used to generate and analyse content: Google Search Console, .</li>
          <li>Email delivery: Clerk or Brevo.</li>
        </ul>
        <p>We do not sell personal data. We may disclose data where the law requires it or to protect rights and safety.</p>
      </Section>

      <Section id="transfers" title="6. International transfers">
        <p>Our providers may process data outside Nigeria. Where that happens we rely on appropriate safeguards required by the Nigeria Data Protection Act. [LAWYER TO CONFIRM: transfer mechanism and provider locations.]</p>
      </Section>

      <Section id="retention" title="7. How long we keep it">
        <ul>
          <li>Account and profile data: while your account is active, then deleted or anonymised within [X] days of deletion.</li>
          <li>Uploaded documents, chunks and drafts: until you delete them or close your account.</li>
          <li>Consent records: [X] years after account closure, as proof of compliance.</li>
          <li>Security logs: [X] days.</li>
        </ul>
      </Section>

      <Section id="rights" title="8. Your rights">
        <p>You may ask us to:</p>
        <ul>
          <li>tell you what we hold and give you a copy (access);</li>
          <li>correct inaccurate or incomplete data (rectification);</li>
          <li>delete your data where we no longer need it or have no lawful basis to keep it (erasure);</li>
          <li>limit how we use it while a dispute is resolved (restriction);</li>
          <li>stop processing based on our legitimate interests, and stop any direct marketing (objection);</li>
          <li>give you your data in a structured, machine-readable format (portability);</li>
          <li>withdraw consent at any time, without affecting earlier processing.</li>
        </ul>
        <p>Email <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. We may need to verify your identity first, and we will explain any lawful refusal.</p>
      </Section>

      <Section id="security" title="9. Security">
        <p>We use access controls, encryption in transit, per-user data isolation and logging. No system is perfectly secure. If a breach affects your data we will act as the law requires.</p>
      </Section>

      <Section id="cookies" title="10. Cookies">
        <p>See our <a href="/cookies">Cookie Policy</a> for details and to change your choices.</p>
      </Section>

      <Section id="complaints" title="11. Contact and complaints">
        <p>Contact us first at <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. You also have the right to complain to the Nigeria Data Protection Commission (<a href="https://ndpc.gov.ng" target="_blank" rel="noreferrer">ndpc.gov.ng</a>). [103]</p>
      </Section>

      <Section id="changes" title="12. Changes">
        <p>We will date and version any update and tell you about material changes.</p>
      </Section>
    </>
  );
}