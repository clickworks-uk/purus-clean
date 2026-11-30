import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Start the conversation"
        lede="Tell us what you need and we will come back to you with a price and a date."
        image="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=2000&q=78"
        alt="A bright, freshly cleaned lounge"
      />
      <section id="enquiry" className="scroll-mt-20 bg-ink">
        <EnquiryForm />
      </section>
    </>
  );
}
