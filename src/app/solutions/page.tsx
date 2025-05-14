import Head from 'next/head';
import Navbar from '../components/home/Navbar'; // Navbar from the home folder
import Footer from '../components/home/Footer'; // Footer from the home folder
import SolutionsPageContent from '../components/solutions/SolutionsPageContent'; // Solutions page content

export default function SolutionsPage() {
  return (
    <>
      <Head>
        <title>Solutions</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        <Navbar /> {/* Navbar */}
        <main className="content-wrapper">
          <SolutionsPageContent /> {/* Solutions content */}
        </main>
        <Footer /> {/* Footer */}
      </div>
    </>
  );
}
