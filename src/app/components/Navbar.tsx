"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">
          <span className="bg-white text-black px-2 py-1">NERDI</span>
          <span className="text-white">ENCE</span>
        </div>

        {/* Nav Items */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-400 transition">About</Link>
          <Link href="/solutions" className="hover:text-yellow-400 transition">Solutions</Link>
          <Link href="/case-studies" className="hover:text-yellow-400 transition">Case Studies</Link>
          <Link href="/join" className="hover:text-yellow-400 transition">Join</Link>
          <Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link>
        </nav>

        {/* Get in Touch Button */}
        <Link href="/contact">
          <button className="bg-yellow-400 text-black px-4 py-2 rounded-md hover:bg-yellow-300 transition">
            Get in Touch
          </button>
        </Link>
      </div>
    </header>
  );
}
