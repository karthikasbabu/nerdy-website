import HeroSection from './components/HeroSection';
import NavigationGrid from './components/NavigationGrid';
import '../styles/global.css';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <div className="page-container">
      <div className="content-wrapper">
        <HeroSection />
        <NavigationGrid />
      </div>
      <Footer />
    </div>
  );
}
