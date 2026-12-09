import LegalPage, { H2, P, UL, LI, A } from '../components/LegalPage';
import { CONTACT, LEGAL, UPLOAD_TYPES } from '../lib/content';

export default function Privacy() {
  const who = LEGAL.entityName || 'Purus Clean';

  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy policy"
      intro={`How ${who} collects, uses and protects your personal information when you use this website.`}
    >
      <H2>Who we are</H2>
      <P>
        {who} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides commercial and
        residential cleaning across the West Midlands. We are the data
        controller for the personal information described in this policy.
      </P>
      <UL>
        <LI>
          Email: <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A>
        </LI>
        <LI>
          Phone and WhatsApp:{' '}
          <A href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</A>
        </LI>
        {LEGAL.companyNumber && <LI>Company number: {LEGAL.companyNumber}</LI>}
        {LEGAL.registeredAddress && <LI>Address: {LEGAL.registeredAddress}</LI>}
        {LEGAL.icoNumber && (
          <LI>Registered with the Information Commissioner&apos;s Office: {LEGAL.icoNumber}</LI>
        )}
      </UL>

      <H2>What we collect</H2>
      <P>
        We only collect what you choose to send us. There is no account to
        create and no tracking of your browsing.
      </P>
      <UL>
        <LI>
          <strong className="font-normal text-fg">Enquiry form</strong> — your
          first and last name, phone number, email address, the services you
          select, anything you write in the message box, and any files you
          attach ({UPLOAD_TYPES}). Attachments are optional and are intended
          for photographs of the property.
        </LI>
        <LI>
          <strong className="font-normal text-fg">Newsletter</strong> — your
          email address, and the date and time you signed up.
        </LI>
        <LI>
          <strong className="font-normal text-fg">
            If you contact us directly
          </strong>{' '}
          — whatever you include in your email, phone call or WhatsApp message.
        </LI>
        <LI>
          <strong className="font-normal text-fg">Technical data</strong> — our
          hosting provider records standard server information such as your IP
          address and browser type in order to serve the site and protect it
          from abuse.
        </LI>
      </UL>
      <P>
        We do not ask for payment card details through this website, and we do
        not knowingly collect information about children or any special
        category data (such as health or religious belief). Please do not send
        us such information.
      </P>

      <H2>Cookies and analytics</H2>
      <P>
        This website sets no cookies. It uses no analytics, advertising or
        tracking scripts, and stores nothing in your browser&apos;s local or
        session storage. That is why you are not asked to accept cookies. If we
        introduce analytics in future we will add a consent banner and update
        this policy first.
      </P>
      <P>
        Photographs on the site are served by Unsplash, which will receive your
        IP address in order to deliver the image. Fonts are served from our own
        domain, so no font provider sees your visit.
      </P>
      <P>
        The footer carries a Trustpilot &ldquo;Review us&rdquo; button, which
        Trustpilot loads from its own servers and displays in a frame. Trustpilot
        therefore receives your IP address and the address of the page you are
        on. We have checked that it sets no cookies and stores nothing in your
        browser. If you follow it through to leave a review, anything you do on
        Trustpilot is covered by Trustpilot&apos;s own privacy policy, not this
        one.
      </P>

      <H2>Why we use it, and our lawful basis</H2>
      <UL>
        <LI>
          <strong className="font-normal text-fg">To answer your enquiry
          and quote for work</strong> — our legitimate interest in responding
          to someone who has approached us, and taking steps at your request
          before entering a contract.
        </LI>
        <LI>
          <strong className="font-normal text-fg">To send the newsletter</strong>{' '}
          — your consent. You can withdraw it at any time, and every email
          includes an unsubscribe link.
        </LI>
        <LI>
          <strong className="font-normal text-fg">To keep the site secure</strong>{' '}
          — our legitimate interest in preventing spam, abuse and fraud.
        </LI>
        <LI>
          <strong className="font-normal text-fg">To meet legal duties</strong>{' '}
          — where we are required to keep records, for example for tax.
        </LI>
      </UL>

      <H2>Who we share it with</H2>
      <P>
        We do not sell your information or share it for marketing. We use a
        small number of service providers who process data on our instructions:
      </P>
      <UL>
        <LI>
          <strong className="font-normal text-fg">Netlify</strong> — hosts the
          website and runs the form endpoints.
        </LI>
        <LI>
          <strong className="font-normal text-fg">Resend</strong> — delivers
          enquiry and newsletter emails to our inbox.
        </LI>
        <LI>
          <strong className="font-normal text-fg">Unsplash</strong> — serves
          the photography, and so receives your IP address.
        </LI>
        <LI>
          <strong className="font-normal text-fg">Trustpilot</strong> — provides
          the review button in the footer, and so receives your IP address and
          the page you are viewing.
        </LI>
        <LI>
          <strong className="font-normal text-fg">Meta</strong> — if you choose
          to message us on WhatsApp, that conversation is handled by WhatsApp
          under Meta&apos;s own privacy policy.
        </LI>
      </UL>
      <P>
        Some of these providers operate outside the UK. Where personal data is
        transferred abroad it is protected by the UK International Data
        Transfer Agreement, the UK Addendum to the EU Standard Contractual
        Clauses, or an adequacy decision.
      </P>
      <P>
        We may also disclose information where the law requires it, or to
        establish or defend legal claims.
      </P>

      <H2>How long we keep it</H2>
      <UL>
        <LI>
          Enquiries that do not become work: up to 12 months, so we can pick up
          the conversation if you come back to us.
        </LI>
        <LI>
          Customer records, including invoices: 6 years after the last job, to
          meet HMRC requirements.
        </LI>
        <LI>
          Newsletter subscribers: until you unsubscribe, plus a record of the
          unsubscribe so we do not contact you again by mistake.
        </LI>
        <LI>
          Photographs you attach: deleted once the quote is settled, unless you
          become a customer and they relate to the work.
        </LI>
      </UL>

      <H2>How we protect it</H2>
      <P>
        The site is served over HTTPS and sends a strict content security
        policy. Form submissions are validated on the server, rate limited by
        IP address, and filtered for automated submissions. Attachments are
        limited by type and size. Access to our inbox is restricted to the
        people who need it.
      </P>
      <P>
        No system is perfectly secure. If a breach occurs that is likely to
        risk your rights and freedoms, we will report it to the Information
        Commissioner&apos;s Office within 72 hours and tell you where required.
      </P>

      <H2>Your rights</H2>
      <P>
        Under UK data protection law you have the right to access a copy of
        your information, to have it corrected or erased, to restrict or object
        to how we use it, to data portability, and to withdraw consent where
        consent is the basis we rely on. You will not be subject to automated
        decision-making.
      </P>
      <P>
        To exercise any of these, email{' '}
        <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A>. We will respond
        within one month.
      </P>
      <P>
        If you are unhappy with how we have handled your information you can
        complain to the Information Commissioner&apos;s Office at{' '}
        <A href="https://ico.org.uk/make-a-complaint/">ico.org.uk</A> or on
        0303 123 1113. We would appreciate the chance to put things right
        first.
      </P>

      <H2>Changes</H2>
      <P>
        We may update this policy as the business or the website changes. The
        date at the top shows when it was last revised.
      </P>
    </LegalPage>
  );
}
