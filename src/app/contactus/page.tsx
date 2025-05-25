import Contact from "./Contact"; // Should point to /app/contactus/Contact.tsx
import Locations from "./Locations"; // Should point to /app/contactus/Locations.tsx
import Footer from "../Footer"; // Should point to /app/Footer.tsx
import Navbar from "../Navbar"; // Should point to /app/Navbar.tsx



export default function ContactPage() {
  return (
    <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
      
     <Navbar />
     <main>
      <Contact />
      <Locations/>
      </main>
      <Footer/>
    </div>
  );
}
