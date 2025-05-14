// "use client";

// import React from "react";
// // import '../../styles/globals.css';
// import Contact from "../components/contactus/Contact"; // adjust the path if needed
// import Navbar from "../Navbar";
// import Locations from "../components/contactus/Locations";
// import Join from "../components/contactus/join";
// import Impact from "../components/contactus/Impact";
// import Footer from "../Footer";

// export default function HomePage() {
//   return (
//     <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
//        <Navbar/>
//       <Contact />
//       <Locations/>
//       {/* <Join/> */}
//       {/* <Impact/> */}
//       <Footer/>
//     </div>
//   );
// }

"use client";

import React from "react";
import Contact from "../components/contactus/Contact"; // adjust the path if needed
import Navbar from "../Navbar";
import Locations from "../components/contactus/Locations";
import Footer from "../Footer";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-none max-md:max-w-[991px] max-sm:max-w-screen-sm font-poppins">
       <Navbar/>
      <Contact />
      <Locations/>
      <Footer/>
    </div>
  );
}