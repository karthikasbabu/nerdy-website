"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react"; // or use any icon library
import logo from "@/images/nerdywhite.png"; // adjust path as needed

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">
          <Image src={logo} alt="Nerdience Logo" className="logo" />
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Nav Items (Desktop) */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-400 transition">About</Link>
          <Link href="/solutions" className="hover:text-yellow-400 transition">Solutions</Link>
          <Link href="/case-studies" className="hover:text-yellow-400 transition">Case Studies</Link>
          <Link href="/join" className="hover:text-yellow-400 transition">Join</Link>
          <Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link>
        </nav>

        {/* Button (Desktop) */}
        <div className="hidden md:block">
          <Link href="/contact">
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-md hover:bg-yellow-300 transition">
              Get in Touch
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
  <div className="md:hidden px-6 pb-4 flex flex-col space-y-4 bg-black text-white">
    <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition">Home</Link>
    <Link href="/about" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition">About</Link>
    <Link href="/solutions" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition">Solutions</Link>
    <Link href="/case-studies" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition">Case Studies</Link>
    <Link href="/join" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition">Join</Link>
    <Link href="/contact" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition">Contact</Link>
    <Link href="/contact">
      <button className="bg-yellow-400 text-black px-4 py-2 rounded-md hover:bg-yellow-300 transition w-full">
        Get in Touch
      </button>
    </Link>
  </div>
)}
    </header>
  );
}