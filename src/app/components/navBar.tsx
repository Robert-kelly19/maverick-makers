'use client';
import Link from "next/link";
import { useState } from "react";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-4 py-3">
      <div className="text-xl md:text-2xl font-bold"> <Link href='/'>MAVERICKMAKER</Link> </div>

      <ul className="hidden md:flex font-bold space-x-6">
        <li><Link href="/#">Blog</Link></li>
        <li><Link href="/#about">About</Link></li>
        <li><Link href="/#">Products</Link></li>
      </ul>

      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <span className="text-2xl">&times;</span> : <span className="text-2xl">&#9776;</span>}
        </button>
      </div>

      {isOpen && (
        <ul className="absolute top-16 left-0 w-full flex flex-col items-center font-bold space-y-4 py-8 px-4  md:hidden">
          <li><Link href="/#">Blog</Link></li>
          <li><Link href="/#about">About</Link></li>
          <li><Link href="/#">Products</Link></li>
        </ul>
      )}
    </nav>
  );
}
