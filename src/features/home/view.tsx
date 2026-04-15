import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import NewProductSection from './components/NewProductSection';
import TestimonialSection from './components/TestimonialSection';
import ToolsSection from './components/ToolsSection';

export default function HomeView() {
  return (
    <>
      <HeroSection />
      <div className="mt-[60px]">
        <CategorySection />
        <NewProductSection />
        <TestimonialSection />
        <ToolsSection />
      </div>
    </>
  );
}
