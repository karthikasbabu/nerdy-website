
import Head from 'next/head';
import JoinPage from './JoinPageContent';
import Navbar from '../Navbar';
import LifeAtNerdience from './LifeAtNerdience';
import Roles from './roles';
import Footer from '../Footer';


export default function Join() {
  return (
    <>
      <Head>
        <title>Join Our Team</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        {/* Render Navbar with transparent background if needed */}
        <Navbar transparent={true} />
        <main className="content-wrapper">
       <JoinPage />
       <LifeAtNerdience />
      <Roles />
        </main>
        <Footer />
        
      </div>
    </>
  );
}
