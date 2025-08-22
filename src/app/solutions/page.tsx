import Head from "next/head";
import Navbar from "../Navbar";
import Footer from "../Footer";
import SolutionsPageContent from "./SolutionsPageContent";
import ServicesPage from "./servicespage";
import WhatsAppButton from "./whatsapp";
import ScrollButton from "../ScrollButton"; // ✅ correct import

export default function SolutionsPage() {
  return (
    <>
      <Head>
        <title>Solutions</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="page-container">
        <Navbar transparent={true} />
        <main className="content-wrapper">
          <SolutionsPageContent />
          <WhatsAppButton />
          <ScrollButton /> {/* ✅ your up/down button */}
        </main>
        <ServicesPage />
        <Footer />
      </div>
    </>
  );
}
