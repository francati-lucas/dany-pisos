import React from 'react';
import { ShieldCheck, Truck, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Home({ setCurrentPage }) {
  const benefits = [
    {
      icon: <Sparkles size={32} className="benefit-icon" />,
      title: 'Estilo & Design',
      description: 'Modelos modernos de pisos vinílicos e laminados alinhados com as últimas tendências de arquitetura.'
    },
    {
      icon: <Truck size={32} className="benefit-icon" />,
      title: 'Entrega Ágil',
      description: 'Logística rápida em Campinas e região para que sua obra não fique parada.'
    },
    {
      icon: <ShieldCheck size={32} className="benefit-icon" />,
      title: 'Garantia de Qualidade',
      description: 'Trabalhamos apenas com as melhores marcas do mercado, garantindo durabilidade e alta resistência.'
    },
    {
      icon: <CheckCircle2 size={32} className="benefit-icon" />,
      title: 'Atendimento Familiar',
      description: 'Atendimento consultivo e próximo para ajudar você a escolher o piso ideal para o seu ambiente.'
    }
  ];

  const quickCategories = [
    { id: 'vinilicos', name: 'Pisos Vinílicos', desc: 'Conforto térmico, isolamento acústico e 100% resistente à água.', img: '/src/assets/piso_vinilico_1.webp' },
    { id: 'laminados', name: 'Pisos Laminados', desc: 'A beleza clássica da madeira natural com excelente resistência a riscos.', img: '/src/assets/piso_laminado_1.webp' },
    { id: 'porcelanatos', name: 'Porcelanatos', desc: 'Sofisticação e alto brilho para ambientes modernos e amplos.', img: '/src/assets/porcelanato_1.webp' },
    { id: 'rodapes', name: 'Rodapés e Acabamentos', desc: 'O detalhe perfeito em poliestireno para valorizar portas e pisos.', img: '/src/assets/rodape_1.webp' }
  ];

  const testimonials = [
    {
      text: 'O atendimento da Dany é sensacional. Ela nos ajudou a escolher o vinílico ideal para o nosso apartamento. O piso ficou maravilhoso, muito fácil de limpar!',
      author: 'Fernanda Lima',
      location: 'Campinas - SP'
    },
    {
      text: 'Comprei os pisos laminados para os quartos e os rodapés brancos de 10cm. A entrega foi super rápida e o preço foi o melhor que encontrei na região.',
      author: 'Carlos Eduardo',
      location: 'Valinhos - SP'
    }
  ];

  const handleCategoryClick = (catId) => {
    // Redireciona para o catálogo com a categoria selecionada (será implementado no App.jsx)
    window.selectedCategoryFromHome = catId;
    setCurrentPage('catalog');
    window.scrollTo(0, 0);
  };

  return (
    <div className="home-page fade-in">
      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/src/assets/hero_bg.webp')` }}>
        <div className="container hero-content">
          <span className="hero-subtitle">Elegância a cada passo</span>
          <h1>Transforme seus ambientes com os melhores pisos de Campinas</h1>
          <p>
            Venda especializada de pisos laminados, vinílicos, rodapés e porcelanatos de alta durabilidade com consultoria exclusiva para sua obra.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => setCurrentPage('contact')}
            >
              Solicitar Orçamento Grátis
            </button>
            <button 
              className="btn btn-outline btn-white"
              onClick={() => setCurrentPage('catalog')}
            >
              Ver Catálogo
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section benefits-section">
        <div className="container">
          <div className="section-title">
            <h2>Por que escolher a Dany Pisos?</h2>
            <p>Compromisso com a sua satisfação em cada metro quadrado</p>
          </div>
          <div className="benefits-grid">
            {benefits.map((b, index) => (
              <div className="benefit-card" key={index}>
                <div className="benefit-icon-wrapper">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="section categories-showcase bg-light">
        <div className="container">
          <div className="section-title">
            <h2>Nossas Linhas de Produtos</h2>
            <p>Soluções ideais para residências e escritórios</p>
          </div>
          <div className="showcase-grid">
            {quickCategories.map((c, index) => (
              <div 
                className="showcase-card" 
                key={index}
                onClick={() => handleCategoryClick(c.id)}
              >
                <div className="showcase-img-wrapper">
                  <img src={c.img} alt={c.name} loading="lazy" />
                </div>
                <div className="showcase-info">
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                  <span className="showcase-link">
                    Ver modelos <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Interactive Showcase */}
      <section className="section installation-showcase">
        <div className="container">
          <div className="section-title">
            <h2>Inspire-se no Resultado</h2>
            <p>O antes e depois que faz toda a diferença no lar</p>
          </div>
          <div className="gallery-preview-container">
            <div className="gallery-card">
              <div className="gallery-img-side">
                <div className="badge badge-before">Antes</div>
                <div className="grey-floor-simulated">
                  {/* Fundo cinza de cimento simulando o contrapiso antes do vinilico */}
                </div>
                <div className="simulated-label">Contrapiso Irregular</div>
              </div>
              <div className="gallery-img-side">
                <div className="badge badge-after">Depois</div>
                <img src="/src/assets/piso_vinilico_1.webp" alt="Instalação Vinílico" />
                <div className="simulated-label">Piso Vinílico Barcelona Instalado</div>
              </div>
            </div>
            <div className="gallery-cta">
              <h3>Quer esse mesmo resultado na sua casa?</h3>
              <p>Tiramos as medidas e indicamos a quantidade ideal para evitar desperdício de material.</p>
              <button 
                className="btn btn-accent"
                onClick={() => setCurrentPage('contact')}
              >
                Falar com Consultor no WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section bg-light">
        <div className="container">
          <div className="section-title">
            <h2>O que dizem nossos clientes</h2>
            <p>Opinião de quem já comprou e aprovou nossos revestimentos</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, index) => (
              <div className="testimonial-card" key={index}>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <h4>{t.author}</h4>
                  <span>{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
