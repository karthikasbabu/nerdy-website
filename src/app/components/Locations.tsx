"use client";
import { Mail, Phone, Users } from "lucide-react";
import Image from "next/image";

export default function Locations() {
  return (
    <section className="bg-yellow-100 py-16 text-center font-poppins">
      <h2 className="text-4xl font-semibold text-yellow-700 mb-12">Our Locations</h2>

      {/* Location cards */}
      <div className="flex flex-col md:flex-row justify-center gap-12 px-6">
        {/* Kochi */}
        <div className="bg-white rounded-xl shadow-md p-4 w-full md:w-[300px]">
          <Image
            src="/kochi.jpg" // Save this in your /public folder
            alt="Kochi"
            width={300}
            height={180}
            className="rounded-md object-cover"
          />
          <p className="mt-4 font-medium">Nerdience Technologies Pvt Ltd, Kochi</p>
        </div>

        {/* Trivandrum */}
        <div className="bg-white rounded-xl shadow-md p-4 w-full md:w-[300px]">
          <Image
            src="/trivandrum.jpg" // Save this in your /public folder
            alt="Trivandrum"
            width={300}
            height={180}
            className="rounded-md object-cover"
          />
          <p className="mt-4 font-medium">Nerdience Technologies Pvt Ltd, Trivandrum</p>
        </div>
      </div>

      {/* Contacts */}
      <div className="mt-12 flex flex-col md:flex-row justify-center gap-10 px-6">
        {/* General Enquiry */}
        <div className="bg-white shadow-md rounded-md px-6 py-4 flex items-center gap-4 justify-center">
          <Phone className="text-yellow-600" />
          <div className="text-left">
            <p className="font-medium text-sm text-gray-600">General Enquiry</p>
            <p className="text-xl font-semibold">+91 0000000000</p>
          </div>
        </div>

        {/* HR Enquiry */}
        <div className="bg-white shadow-md rounded-md px-6 py-4 flex items-center gap-4 justify-center">
          <Users className="text-yellow-600" />
          <div className="text-left">
            <p className="font-medium text-sm text-gray-600">HR Enquiry</p>
            <p className="text-xl font-semibold">+91 0000000000</p>
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="mt-10 flex justify-center">
        <div className="bg-white shadow-md rounded-md px-8 py-4 flex items-center gap-4">
          <Mail className="text-yellow-600" />
          <p className="text-lg font-medium">nerdience@gmail.com</p>
        </div>
      </div>
    </section>
  );
}
