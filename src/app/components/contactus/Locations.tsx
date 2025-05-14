'use client';
import { Mail, MapPin, Phone } from 'lucide-react';
import React from 'react';

export default function Locations() {
  return (
    <section className="bg-[linear-gradient(to_bottom,_#FEFEFE,_#FFD400)] px-[160px] py-[111px]">
      <h1 className="text-5xl font-semibold mb-12">Our Locations</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Cochin */}
        <div>
          <h2 className="text-xl font-bold mb-4">COCHIN</h2>
          <div className="flex items-start gap-3 mb-2">
            <MapPin className="w-5 h-5 mt-1" />
            <div>
              <p>COK</p>
              <p>Level 2, Neucleus Mall</p>
              <p>Maradu, Cochin</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <Phone className="w-5 h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="tel:+917736774080">+91 7736774080</a>
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
          <p className="font-semibold">For general</p>
          <div className="flex items-center gap-3 mt-1">
            <Mail className="w-5 h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="mailto:info@nerdience.com">info@nerdience.com</a>
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
        </div>

        {/* Trivandrum */}
        <div>
          <h2 className="text-xl font-bold mb-4">TRIVANDRUM</h2>
          <div className="flex items-start gap-3 mb-2">
            <MapPin className="w-5 h-5 mt-1" />
            <div>
              <p>TRV</p>
              <p>Medical College</p>
              <p>Trivandrum</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <Phone className="w-5 h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="tel:+918089284080">+91 8089284080</a>
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
          <p className="font-semibold">For Sales</p>
          <div className="flex items-center gap-3 mt-1">
            <Mail className="w-5 h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="mailto:sales@nerdience.com">sales@nerdience.com</a>
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col">
          <p className="font-semibold">For COK & TRV</p>
          <div className="flex items-center gap-3 mt-1">
            <Mail className="w-5 h-5" />
            <p className="group relative inline-block cursor-pointer text-black">
              <a href="mailto:ceo@nerdience.com">ceo@nerdience.com</a>
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full"></span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}