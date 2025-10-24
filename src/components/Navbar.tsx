"use client"
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (pathname === '/') {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  return (
    <nav className="list">
      <a href="#about" onClick={(e) => handleScroll(e, 'about')}>
        Sobre Mí
      </a>
      <a href="#skills" onClick={(e) => handleScroll(e, 'skills')}>
        Habilidades
      </a>
      <Link href="/projects">Proyectos</Link>
      <Link href="/contact">Contacto</Link>
    </nav>
  );
};

export default Navbar;