import HeroSection from './components/HeroSection';
import '../styles/global.css';
import NavigationGrid from './components/NavigationGrid';
import NavigationSection from './components/NavigationSection';


export default function HomePage() {
  return (
    <div className="w-full min-h-screen overflow-hidden">
      <HeroSection />
      <NavigationGrid/>
     
    </div>
  );
}
