import React from 'react';
import { Phone, MapPin, Clock, Hammer } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Col 1: About */}
        <div className="footer-col footer-about">
          <div className="footer-logo" onClick={() => handleNavClick('home')}>
            <Hammer size={22} className="logo-icon" />
            <span>Dany Pisos</span>
          </div>
          <p className="footer-desc">
            Sua loja parceira de acabamentos e revestimentos em Campinas/SP. Oferecemos pisos laminados, vinílicos e rodapés de alta qualidade para transformar seu ambiente.
          </p>
        </div>

        {/* Col 2: Navigation */}
        <div className="footer-col">
          <h3>Links Úteis</h3>
          <ul className="footer-links">
            <li><button onClick={() => handleNavClick('home')}>Início</button></li>
            <li><button onClick={() => handleNavClick('catalog')}>Catálogo de Pisos</button></li>
            <li><button onClick={() => handleNavClick('contact')}>Solicitar Orçamento</button></li>
          </ul>
        </div>

        {/* Col 3: Contact */}
        <div className="footer-col">
          <h3>Contato</h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>Jardim Carlos Lourenço, Campinas - SP</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <a href="tel:+551933973244">(19) 3397-3244</a>
            </li>
            <li>
              <Clock size={18} className="contact-icon" />
              <span>Seg a Sex: 8h às 18h<br />Sáb: 8h às 13h</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>&copy; {currentYear} Dany Pisos. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por <span className="developer-tag">Lucas</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
