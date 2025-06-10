'use client';
import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Locations() {
  return (
    <section
      className="px-8 md:px-[200px] py-[50px] md:py-[111px] xl:px-[200px] xl:py-[150px]" // Adjust padding for larger screens
      style={{
        background: "linear-gradient(180deg, #FEFEFE 0%, rgba(255, 212, 0, 0.60) 100%)",
      }}
    >
      <style jsx>{`
        @media (max-width: 1024px){
          section {
            padding: 6rem 6rem 6rem;
          }
        }
        @media (min-width: 1800px) {
          section {
            padding-left: 400px;
            padding-right: 400px;
          }
        }
      `}</style>

      <h1 className="text-3xl md:text-5xl font-semibold mb-8 md:mb-12 text-center md:text-left">
        Our Locations
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 text-center md:text-left">
        {/* Cochin */}
        <div className="space-y-6">
          <h2 className="text-lg md:text-xl font-bold">COCHIN</h2>
          <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3">
            <MapPin className="w-4 md:w-5 h-4 md:h-5 mt-1" />
            <div>
              <p>Level 2, ABAD Neucleus</p>
              <p>Maradu, Cochin</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3">
            <Phone className="w-4 md:w-5 h-4 md:h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="tel:+917736774080">+91 7736774080</a>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
          <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3">
            <Mail className="w-4 md:w-5 h-4 md:h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="mailto:cok@nerdience.com">cok@nerdience.com</a>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
        </div>

        {/* Trivandrum */}
        <div className="space-y-6 mt-6 md:mt-0">
          <h2 className="text-lg md:text-xl font-bold">TRIVANDRUM</h2>
          <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3">
            <MapPin className="w-4 md:w-5 h-4 md:h-5 mt-1" />
            <div>
              <p>Medical College</p>
              <p>Trivandrum</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3">
            <Phone className="w-4 md:w-5 h-4 md:h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="tel:+918089284080">+91 8089284080</a>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
          <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3">
            <Mail className="w-4 md:w-5 h-4 md:h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="mailto:trv@nerdience.com">trv@nerdience.com</a>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
