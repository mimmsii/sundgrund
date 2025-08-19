import { useState } from 'react';
import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-6 left-10 w-full z-50">
      {/* Hamburger och X ikon */}
      {!isOpen && (
        <div className="p-4">
            <button
                onClick={() => setIsOpen(true)}
                className="text-white focus:outline-none cursor-pointer"
                aria-label="Öppna meny"
            >
                <Menu size={44} />
            </button>
        </div>
        )}

      {/* Meny */}
      <nav
        className={`fixed top-0 left-0 h-28 w-full bg-sky-950/75 backdrop-blur-xl text-white transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Stäng-knapp inne i menyn */}
        <div className="fixed top-10 left-14">
          <button
            onClick={() => setIsOpen(false)}
            className="text-white focus:outline-none cursor-pointer"
            aria-label="Stäng meny"
          >
            <X size={44} />
          </button>
        </div>

        {/* Menylänkar */}
        <div className="h-full flex justify-center gap-20 items-center">
            <Link to="/" onClick={() => setIsOpen(false)} className="uppercase text-lg hover:underline underline-offset-4">
            Hem
          </Link>
            <Link to="/" onClick={() => setIsOpen(false)} className="uppercase text-lg hover:underline underline-offset-4">
            Våra tjänster
          </Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="uppercase text-lg hover:underline underline-offset-4">
            Om oss
          </Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="uppercase text-lg hover:underline underline-offset-4">
            Kontakta oss
          </Link>
        </div>
      </nav>
    </header>
  );
}
