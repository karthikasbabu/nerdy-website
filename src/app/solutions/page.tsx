import Head from 'next/head';
import Footer from '../Footer'; // Footer from the home folder
import SolutionsPageContent from './SolutionsPageContent'; // Solutions page content
import Navbar from '../Navbar';
import ServicesPage from './servicespage';
import WhatsAppButton from './whatsapp';

export default function SolutionsPage() {
  return (
    <>
      <Head>
        <title>Solutions</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        {/* Render Navbar with transparent background if needed */}
        <Navbar transparent={true} />
        <main className="content-wrapper">
          <SolutionsPageContent /> {/* Solutions content */}
          <WhatsAppButton />
        </main>
        <ServicesPage />
        <Footer /> {/* Footer */}
      </div>
    </>
  );
}
