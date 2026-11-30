import PageHeader from '../components/PageHeader';
import Reviews from '../components/Reviews';
import SocialFeed from '../components/SocialFeed';

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="What our customers say"
        lede="Reviews from Google, and the latest from our social feeds."
        image="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=2000&q=78"
        alt="A freshly cleaned living room"
      />
      <Reviews headless />
      <SocialFeed />
    </>
  );
}
