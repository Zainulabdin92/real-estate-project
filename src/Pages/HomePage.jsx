import { useState } from 'react';
import HeroSection from '../components/HeroSection';
import PropertyCategories from '../components/PropertyCategories';
import FeaturedProperties from '../components/FeaturedProperties';
import WhyChooseUs from '../components/WhyChooseUs';
import PopularLocations from '../components/PopularLocations';

export default function HomePage({ onSave, savedIds }) {
  const [activeTab, setActiveTab] = useState('sale');

  const handleTabChange = (tab) => {
    console.log('🏠 HomePage received tab change:', tab);
    setActiveTab(tab);
  };

  return (
    <>
      <HeroSection activeTab={activeTab} onTabChange={handleTabChange} />
      <PropertyCategories />
      <FeaturedProperties 
        onSave={onSave} 
        savedIds={savedIds} 
        listingType={activeTab} 
      />
      <WhyChooseUs />
      <PopularLocations />
    </>
  );
}