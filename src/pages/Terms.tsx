import LegalPage, { H2, P, UL, LI, A } from '../components/LegalPage';
import { CONTACT, LEGAL } from '../lib/content';

export default function Terms() {
  const who = LEGAL.entityName || 'Purus Clean';

  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of use"
      intro={`The terms on which you may use this website and send us an enquiry. These are website terms — the terms for cleaning work itself are agreed separately when you book.`}
    >
      <H2>Who we are</H2>
      <P>
        This website is operated by {who}, providing commercial and residential
        cleaning across the West Midlands. You can reach us at{' '}
        <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A> or{' '}
        <A href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</A>.
      </P>
      {(LEGAL.companyNumber || LEGAL.registeredAddress) && (
        <UL>
          {LEGAL.companyNumber && <LI>Company number: {LEGAL.companyNumber}</LI>}
          {LEGAL.registeredAddress && <LI>Registered address: {LEGAL.registeredAddress}</LI>}
        </UL>
      )}
      <P>
        By using this website you accept these terms. If you do not accept
        them, please do not use the site.
      </P>

      <H2>Enquiries are not bookings</H2>
      <P>
        Sending an enquiry through this website does not create a contract and
        does not reserve a date. It is an invitation for us to quote. A booking
        exists only once we have confirmed it with you in writing, and the
        terms of the work itself are agreed at that point.
      </P>
      <P>
        Anything described on this site about our services is a general
        description. The scope of a particular job is whatever we agree with
        you in writing for that job.
      </P>

      <H2>Quotations</H2>
      <P>
        Any figure we give in response to an enquiry is an estimate based on
        the information you provide. If the property turns out to be materially
        different from how it was described, we will tell you before carrying
        out the work and agree a revised figure with you.
      </P>

      <H2>Using this website</H2>
      <P>You agree not to:</P>
      <UL>
        <LI>Use the site for any unlawful or fraudulent purpose.</LI>
        <LI>
          Submit false information, or anyone else&apos;s personal details
          without their permission.
        </LI>
        <LI>
          Upload any file containing a virus or other harmful code, or any
          material you do not have the right to share.
        </LI>
        <LI>
          Attempt to gain unauthorised access to the site, its servers, or any
          connected system.
        </LI>
        <LI>
          Use automated means to scrape, overload or disrupt the site.
        </LI>
      </UL>
      <P>
        We may withdraw access to the site, or decline an enquiry, without
        notice.
      </P>

      <H2>Files you upload</H2>
      <P>
        You may attach photographs or documents to an enquiry. By doing so you
        confirm you have the right to share them, and you grant us permission
        to use them solely for the purpose of preparing your quote and carrying
        out any resulting work. Please do not upload anything confidential or
        sensitive. We handle attachments as described in our{' '}
        <A href="/privacy">privacy policy</A>.
      </P>

      <H2>Intellectual property</H2>
      <P>
        The Purus Clean name, logo and the content of this site belong to us or
        are used under licence, and may not be copied or reused without our
        permission. Photographs on this site are stock imagery used under
        licence and are illustrative; they do not necessarily show our own
        work.
      </P>

      <H2>Accuracy and availability</H2>
      <P>
        We take care to keep the site accurate and up to date, but we do not
        promise that it is free of errors or that it will always be available.
        We may change or withdraw any part of it at any time.
      </P>

      <H2>Our liability</H2>
      <P>
        Nothing in these terms limits our liability for death or personal
        injury caused by our negligence, for fraud, or for anything else that
        cannot lawfully be limited. Your statutory rights as a consumer are not
        affected.
      </P>
      <P>
        Subject to that, we are not liable for any loss arising from your use
        of this website, including loss of profit, loss of business, or loss of
        data. Liability for cleaning work is dealt with in the terms agreed
        when you book, and is covered by our insurance.
      </P>

      <H2>Third-party links</H2>
      <P>
        Where we link to another service, such as WhatsApp, we are not
        responsible for its content or its handling of your information.
      </P>

      <H2>Complaints</H2>
      <P>
        If something is wrong, tell us at{' '}
        <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A> and we will try
        to put it right.
      </P>

      <H2>Changes to these terms</H2>
      <P>
        We may revise these terms from time to time. The version that applies
        is the one published when you use the site.
      </P>

      <H2>Governing law</H2>
      <P>
        These terms are governed by the law of England and Wales, and the
        courts of England and Wales have jurisdiction. If you live elsewhere in
        the UK, you may bring proceedings in your own jurisdiction.
      </P>
    </LegalPage>
  );
}
