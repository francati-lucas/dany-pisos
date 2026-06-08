import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function Whatsapp() {
  const phoneNumber = '551933973244'; // Telefone da Dany Pisos (Campinas)
  const message = encodeURIComponent('Olá Dany Pisos! Gostaria de saber mais sobre os modelos de pisos e solicitar um orçamento.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a 
      href={whatsappUrl} 
      className="whatsapp-float-btn" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
    >
      <MessageCircle size={30} className="whatsapp-icon" />
      <span className="tooltip-text">Solicitar Orçamento</span>
    </a>
  );
}
