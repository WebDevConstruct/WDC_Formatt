// app/(legal)/terms/page.tsx
import { LEGAL } from "@/lib/legal";
import { Section, Toc } from "@components/legal/Section";

export const metadata = { title: "Terms & Conditions | WDC Formatt" };

const toc = [
  { id: "about", title: "About these Terms" },
  { id: "eligibility", title: "Eligibility and minors" },
  { id: "account", title: "Your account" },
  { id: "service", title: "What the service does" },
  { id: "ai", title: "AI-generated content and sources" },
  { id: "integrity", title: "Academic integrity" },
  { id: "content", title: "Your uploaded content" },
  { id: "acceptable", title: "Acceptable use" },
  { id: "liability", title: "Responsibility and liability" },
  { id: "termination", title: "Suspension and termination" },
  { id: "changes", title: "Changes to these Terms" },
  { id: "law", title: "Governing law" },
  { id: "contact", title: "Contact" },
];

export default function TermsPage() {
  return (
    <>
      <h1>Terms &amp; Conditions</h1>
      <p className="text-stone">Last updated: {LEGAL.updated}</p>
      <Toc items={toc} />

      <Section id="about" title="1. About these Terms">
        <p>{LEGAL.product} is operated by {LEGAL.company} ("WDC", "we", "us"), {LEGAL.address}. By creating an account or using the service you agree to these Terms, our <a href="/privacy">Privacy Policy</a> and our <a href="/cookies">Cookie Policy</a>.</p>
      </Section>

      <Section id="eligibility" title="2. Eligibility and minors">
        <p>You must be at least 15 years old to use {LEGAL.product}. If you are under 18, you may use the service only with the consent of a parent or legal guardian. We collect your date of birth and a guardian's email at sign-up for this purpose, and some features stay restricted until the guardian has responded.</p>
        <p>By registering you confirm that the information you give, including your date of birth, is accurate. We may suspend accounts where we reasonably believe it is not.</p>
      </Section>

      <Section id="account" title="3. Your account">
        <ul>
          <li>Keep your login details confidential. You are responsible for activity on your account.</li>
          <li>Tell us promptly if you suspect unauthorised access.</li>
          <li>One person, one account. Do not share or sell access.</li>
        </ul>
      </Section>

      <Section id="service" title="4. What the service does">
        <p>{LEGAL.product} helps students structure, research and format academic documents, including generating drafts and publication-style PDF files from your prompts and the sources you select. Features, limits and plan allowances may change, and some access is time-limited as shown in your account.</p>
      </Section>

      <Section id="ai" title="5. AI-generated content and sources">
        <p>Responses are produced with the help of AI models and are only as reliable as the sources and instructions behind them. To help you judge them, we label the origin of material where we can:</p>
        <ul>
          <li><strong>Authoritative source:</strong> material that WDC or a course owner has reviewed and approved for a stated course or scope.</li>
          <li><strong>User-provided source:</strong> material you uploaded. It is not treated as authoritative unless it has been reviewed and approved.</li>
          <li><strong>General academic or AI-synthesised content:</strong> background or reasoning that is not backed by a stored source and must be checked by you.</li>
        </ul>
        <p>We work to keep references traceable to stored sources and to avoid presenting unsupported claims as sourced facts. Even so, AI output can be incomplete, outdated or wrong. We do not guarantee accuracy, completeness or fitness for a particular assignment. Responses that go beyond your course syllabus or your lecturer's guidance, or that rely on sources outside the approved knowledge base, are outside what we can vouch for.</p>
        <p>You are responsible for reviewing every output before you rely on it or submit it.</p>
      </Section>

      <Section id="integrity" title="6. Academic integrity">
        <p>Your institution may have rules on AI assistance. You are responsible for knowing and following them, including any requirement to disclose AI use. {LEGAL.product} is a drafting and formatting aid; it is not a substitute for your own understanding and work. We are not liable for academic penalties arising from how you use generated material.</p>
      </Section>

      <Section id="content" title="7. Your uploaded content">
        <ul>
          <li>You keep ownership of what you upload.</li>
          <li>You confirm you have the right to upload it and to let us process it to provide the service. Do not upload material you are not allowed to copy or share, such as restricted exam papers or another person's private data.</li>
          <li>You give us a limited licence to store, process and index your content, and to send it to our AI and infrastructure providers, solely to provide the service to you.</li>
          <li>Uploads are private to your account by default. A source becomes "authoritative" only through our review process, and only for the scope approved.</li>
        </ul>
      </Section>

      <Section id="acceptable" title="8. Acceptable use">
        <p>Do not use the service to break the law, infringe others' rights, submit work in breach of your institution's rules, upload malware, probe or overload our systems, scrape the service, resell access, or attempt to extract our prompts or models.</p>
      </Section>

      <Section id="liability" title="9. Responsibility and liability">
        <p>We are responsible for operating the service with reasonable care, keeping provenance records for sources and citations, and handling your data as described in our Privacy Policy. The service is otherwise provided "as is". To the fullest extent the law allows, we are not liable for indirect or consequential loss, including loss of marks or opportunities, arising from your use of generated content. Nothing here limits liability that cannot lawfully be limited.</p>
      </Section>

      <Section id="termination" title="10. Suspension and termination">
        <p>You may delete your account at any time. We may suspend or end access if you breach these Terms, if required by law, or to protect the service or other users. Time-limited or plan-based access ends according to your plan.</p>
      </Section>

      <Section id="changes" title="11. Changes to these Terms">
        <p>We may update these Terms. Each version has a date and version number, and we record which version you accepted. For material changes we will ask you to accept the new version.</p>
      </Section>

      <Section id="law" title="12. Governing law">
        <p>These Terms are governed by the laws of the Federal Republic of Nigeria. [LAWYER TO CONFIRM: dispute resolution and venue.]</p>
      </Section>

      <Section id="contact" title="13. Contact">
        <p>Questions: <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a></p>
      </Section>
    </>
  );
}