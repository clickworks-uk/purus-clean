import PageHeader from '../components/PageHeader';
import SocialFeed from '../components/SocialFeed';

export default function FeedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our feed"
        title="See the work"
        lede="The latest from our social channels."
        image="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=2000&q=78"
        alt="A freshly cleaned living room"
      />
      <SocialFeed headless />
    </>
  );
}
