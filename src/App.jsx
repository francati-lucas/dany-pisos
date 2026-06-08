import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Whatsapp from './components/Whatsapp';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'catalog':
        return <Catalog />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />
      
      {/* Botão flutuante de WhatsApp */}
      <Whatsapp />
    </div>
  );
}
