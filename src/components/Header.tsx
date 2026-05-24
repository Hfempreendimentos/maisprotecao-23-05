import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);
    if (isHome) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const NavLink = ({ sectionId, children }: { sectionId: string; children: React.ReactNode }) => {
    if (isHome) {
      return (
        <button
          onClick={() => handleNavClick(sectionId)}
          className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium"
        >
          {children}
        </button>
      );
    }
    return (
      <Link
        to={`/#${sectionId}`}
        className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium"
        onClick={() => setIsMenuOpen(false)}
      >
        {children}
      </Link>
    );
  };

  const MobileNavLink = ({ sectionId, children }: { sectionId: string; children: React.ReactNode }) => {
    if (isHome) {
      return (
        <button
          onClick={() => handleNavClick(sectionId)}
          className="block w-full text-left px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium"
        >
          {children}
        </button>
      );
    }
    return (
      <Link
        to={`/#${sectionId}`}
        className="block px-3 py-2 text-gray-700 hover:text-[#006f5c] transition-colors duration-200 font-medium"
        onClick={() => setIsMenuOpen(false)}
      >
        {children}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" onClick={() => setIsMenuOpen(false)}>
            <img
              src="https://i.ibb.co/RVVk7k5/nova-logo-site.png"
              alt="Mais Proteção"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <NavLink sectionId="inicio">Início</NavLink>
            <NavLink sectionId="quem-somos">Quem Somos</NavLink>
            <NavLink sectionId="cursos">Cursos</NavLink>
            <NavLink sectionId="blog">Blog</NavLink>
            <NavLink sectionId="contato">Contato</NavLink>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <a
              href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16b79b] text-white px-6 py-2 rounded-md hover:bg-[#14a085] transition-colors duration-200 font-medium"
            >
              Fale Conosco
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#006f5c] transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <MobileNavLink sectionId="inicio">Início</MobileNavLink>
              <MobileNavLink sectionId="quem-somos">Quem Somos</MobileNavLink>
              <MobileNavLink sectionId="cursos">Cursos</MobileNavLink>
              <MobileNavLink sectionId="blog">Blog</MobileNavLink>
              <MobileNavLink sectionId="contato">Contato</MobileNavLink>
              <div className="pt-2">
                <a
                  href="https://wa.me/554199123468?text=Olá! Gostaria de saber mais sobre os treinamentos da Mais Proteção."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-[#16b79b] text-white px-6 py-2 rounded-md hover:bg-[#14a085] transition-colors duration-200 font-medium"
                >
                  Fale Conosco
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;