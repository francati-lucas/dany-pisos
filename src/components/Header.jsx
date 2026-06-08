import React, { useState } from 'react';
import { Menu, X, Hammer } from 'lucide-react';

export default function Header({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Início' },
    { id: 'catalog', label: 'Catálogo' },
    { id: 'contact', label: 'Contato' }
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className="site-header">
      <div className="container header-container">
        <div className="logo" onClick={() => handleNavClick('home')}>
          <Hammer className="logo-icon" size={24} />
          <span>Dany Pisos</span>
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => handleNavClick('contact')}
          >
            Orçamento Rápido
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
          >
            {item.label}
          </button>
        ))}
        <button 
          className="btn btn-primary w-full"
          onClick={() => handleNavClick('contact')}
        >
          Orçamento Rápido
        </button>
      </div>
    </header>
  );
}
