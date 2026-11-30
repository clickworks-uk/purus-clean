import PageHeader from '../components/PageHeader';
import Faq from '../components/Faq';

export default function Faqs() {
  return (
    <>
      <PageHeader
        eyebrow="FAQs"
        title="Everything you need to know"
        lede="The questions we are asked most. If yours is not here, send it over."
        image="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=2000&q=78"
        alt="A spotless bathroom"
      />
      <Faq headless />
    </>
  );
}
