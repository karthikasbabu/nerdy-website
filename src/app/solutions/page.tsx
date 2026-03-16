import Head from "next/head";
import Navbar from "../Navbar";
import Footer from "../Footer";
import SolutionsPageContent from "./SolutionsPageContent";
import ServicesPage from "./servicespage";
import Link from "next/link";
import "@/styles/home_sections.css";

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
          
        </main>
        <ServicesPage />
        
        <section className="cta-section">
          <h2 className="cta-title">
            Ready to <br /> Succeed?
          </h2>
          <div className="flex justify-center">
            <Link href="/contactus" className="cta-btn">
              Start Your Project
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
