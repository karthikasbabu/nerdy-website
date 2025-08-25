
import Head from 'next/head';
import JoinPage from './JoinPageContent';
import Navbar from '../Navbar';
import LifeAtNerdience from './LifeAtNerdience';
import Roles from './roles';
import Footer from '../Footer';
import ScrollButton from '../ScrollButton';


export default function Join() {
  return (
    <>
      <Head>
        <title>Join Our Team</title>
        
      </Head>
      
        {/* Render Navbar with transparent background if needed */}
        <Navbar transparent={true} />
        
       <JoinPage />
       <LifeAtNerdience />
      <Roles />
      <ScrollButton />
        
        <Footer />
        
      
    </>
  );
}
