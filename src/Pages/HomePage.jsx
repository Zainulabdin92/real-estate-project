import HeroSection from '../components/HeroSection';
import PropertyCategories from '../components/PropertyCategories';
import FeaturedProperties from '../components/FeaturedProperties';
import WhyChooseUs from '../components/WhyChooseUs';
import PopularLocations from '../components/PopularLocations';

export default function HomePage({ onSave, savedIds }) {
  return (
    <>
      <HeroSection />
      <PropertyCategories />
      <FeaturedProperties onSave={onSave} savedIds={savedIds} />
      <WhyChooseUs />
      <PopularLocations />
    </>
  );
}