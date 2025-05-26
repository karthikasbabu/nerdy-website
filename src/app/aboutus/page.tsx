
import Head from 'next/head';

import Navbar from '../Navbar';
import ContentPage from './ContentPage';
import CoreValuesSection from './OurValues';
import AboutHighlight from './SubContent';
import GrowTogetherSection from './GrowTogether';
import DesignHeroSection from './SolutionHighlights';




export default function Join() {
  return (
    <>
      <Head>
        <title>About us</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        {/* Render Navbar with transparent background if needed */}
        <Navbar transparent={true} />
        <main className="content-wrapper">
       
       <ContentPage />
       <CoreValuesSection />
       <AboutHighlight />
       <GrowTogetherSection />
       <DesignHeroSection />
        </main>
        
      </div>
    </>
  );
}
