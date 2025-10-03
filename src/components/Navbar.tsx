import Link from 'next/link';
import React from 'react';

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-black/70 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-xl tracking-wide">
          <span className="text-gold">LUX</span> Broker
        </Link>
        <nav className="flex items-center gap-8 text-sm">
          <Link href="/properties" className="hover:text-gold transition">Portfólio</Link>
          <Link href="/contact" className="hover:text-gold transition">Contato</Link>
        </nav>
      </div>
    </header>
  );
};
