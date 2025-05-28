import Head from 'next/head';
 
import Navbar from '../Navbar';
 
import Footer from '../Footer';
import CaseStudiesComingSoon from './MainPage';

export default function CaseStudies() {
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
<CaseStudiesComingSoon/>
 
</main>
<Footer/>
</div>
</>
);
}