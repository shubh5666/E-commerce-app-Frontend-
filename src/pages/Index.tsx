import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FilterSidebar from '@/components/FilterSidebar';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <FilterSidebar />
          <ProductGrid />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
