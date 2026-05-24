import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Pricing from './components/Pricing';
import Amenities from './components/Amenities';
import FoodAndBeverage from './components/FoodAndBeverage';
import CTA from './components/CTA';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-neon-cyan focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Marquee />
        <Pricing />
        <Amenities />
        <FoodAndBeverage />
        <CTA />
        <Location />
      </main>

      <Footer />
    </div>
  );
}
