import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 bg-black">
      <Link href="/" className="text-white hover:text-yellow-500">
        Home
      </Link>
      <Link href="/solutions" className="text-white hover:text-yellow-500">
        Solutions
      </Link>
    </nav>
  );
}
