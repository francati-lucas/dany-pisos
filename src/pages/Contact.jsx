import React, { useState } from 'react';
import { Phone, MapPin, Mail, Clock, Send, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    floorType: 'Piso Vinílico',
    area: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);

    // Formata mensagem para o WhatsApp
    const phoneNum = '551933973244';
    const textMsg = `Olá Dany Pisos! Envei uma solicitação pelo site:\n\n*Nome:* ${formData.name}\n*Contato:* ${formData.phone}\n*Piso:* ${formData.floorType}\n*Área:* ${formData.area ? formData.area + ' m²' : 'Não informada'}\n*Mensagem:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${phoneNum}?text=${encodeURIComponent(textMsg)}`;
    
    // Abre em nova aba após um pequeno delay para mostrar o feedback visual
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSent(false);
      setFormData({ name: '', phone: '', floorType: 'Piso Vinílico', area: '', message: '' });
    }, 1500);
  };

  return (
    <div className="contact-page fade-in">
      <div className="contact-header-banner">
        <div className="container">
          <h1>Fale Conosco</h1>
          <p>Solicite seu orçamento sem compromisso e tire suas dúvidas com nossa equipe</p>
        </div>
      </div>

      <section className="section contact-content">
        <div className="container contact-grid">
          {/* Form Side */}
          <div className="contact-form-card">
            <h2>Simular Orçamento</h2>
            <p>Preencha os dados abaixo para enviar sua solicitação de orçamento diretamente para nosso WhatsApp.</p>
            
            {isSent ? (
              <div className="form-success-alert">
                <div className="success-icon-wrapper">
                  <Check size={32} />
                </div>
                <h3>Solicitação Enviada!</h3>
                <p>Redirecionando para o WhatsApp para finalizar seu atendimento...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="quote-form">
                <div className="form-group">
                  <label htmlFor="name">Seu Nome *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ex: Maria Silva"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Telefone / WhatsApp *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Ex: (19) 99999-9999"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="area">Área Estimada (m²)</label>
                    <input
                      type="number"
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="Ex: 35"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="floorType">Tipo de Piso de Interesse</label>
                  <select
                    id="floorType"
                    name="floorType"
                    value={formData.floorType}
                    onChange={handleChange}
                  >
                    <option value="Piso Vinílico">Piso Vinílico</option>
                    <option value="Piso Laminado">Piso Laminado</option>
                    <option value="Porcelanato">Porcelanato</option>
                    <option value="Rodapé / Acabamentos">Rodapé / Acabamentos</option>
                    <option value="Ainda não decidi">Ainda não decidi</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Mensagem ou Observações</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ex: Gostaria de colocar vinílico click na minha sala..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full btn-icon">
                  <Send size={18} /> Enviar no WhatsApp
                </button>
              </form>
            )}
          </div>

          {/* Info Side */}
          <div className="contact-info-col">
            <div className="info-cards-stack">
              <h2>Informações de Contato</h2>
              <p className="subtitle-info">Visite nossa loja ou fale conosco pelos canais de atendimento oficial.</p>

              <div className="info-item-card">
                <MapPin size={24} className="info-card-icon" />
                <div className="info-card-text">
                  <h3>Endereço</h3>
                  <p>Jardim Carlos Lourenço, Campinas - SP</p>
                  <a 
                    href="https://maps.google.com/?q=Jardim+Carlos+Lourenco+Campinas+SP" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="map-link-btn"
                  >
                    Ver no Google Maps
                  </a>
                </div>
              </div>

              <div className="info-item-card">
                <Phone size={24} className="info-card-icon" />
                <div className="info-card-text">
                  <h3>Telefone Comercial</h3>
                  <p>(19) 3397-3244</p>
                  <span className="info-extra">Atendimento comercial de segunda a sábado</span>
                </div>
              </div>

              <div className="info-item-card">
                <Mail size={24} className="info-card-icon" />
                <div className="info-card-text">
                  <h3>E-mail</h3>
                  <p>contato@danypisos.com.br</p>
                </div>
              </div>

              <div className="info-item-card">
                <Clock size={24} className="info-card-icon" />
                <div className="info-card-text">
                  <h3>Horário de Funcionamento</h3>
                  <p><strong>Segunda a Sexta:</strong> 8h às 18h</p>
                  <p><strong>Sábado:</strong> 8h às 13h</p>
                </div>
              </div>
            </div>

            {/* Simulating Map Visual */}
            <div className="simulated-map-container">
              <div className="map-placeholder-bg">
                <MapPin size={40} className="floating-pin" />
                <div className="map-badge">Campinas - Jardim Carlos Lourenço</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
