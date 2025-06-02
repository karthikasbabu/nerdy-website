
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
      
        {/* Render Navbar with transparent background if needed */}
        <Navbar transparent={true} />
        
       <JoinPage />
       <LifeAtNerdience />
      <Roles />
        
        <Footer />
        
      
    </>
  );
}
