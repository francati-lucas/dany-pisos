import React, { useState, useEffect } from 'react';
import { products, categories } from '../data/products';
import { Filter, MessageCircle, X, ChevronRight } from 'lucide-react';

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    // Se o usuário clicou em uma categoria na Home, filtra automaticamente
    if (window.selectedCategoryFromHome) {
      setActiveCategory(window.selectedCategoryFromHome);
      window.selectedCategoryFromHome = null; // limpa após usar
    }
  }, []);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const getWhatsAppLink = (productName) => {
    const phoneNumber = '551933973244';
    const message = encodeURIComponent(`Olá Dany Pisos! Vi no catálogo o "${productName}" e gostaria de solicitar um orçamento.`);
    return `https://wa.me/${phoneNumber}?text=${message}`;
  };

  return (
    <div className="catalog-page fade-in">
      <div className="catalog-header-banner">
        <div className="container">
          <h1>Catálogo de Revestimentos</h1>
          <p>Explore nossa seleção premium de pisos vinílicos, laminados, porcelanatos e acabamentos</p>
        </div>
      </div>

      <section className="section catalog-content">
        <div className="container">
          {/* Filters Bar */}
          <div className="catalog-filters">
            <span className="filter-title-label">
              <Filter size={18} /> Filtrar por:
            </span>
            <div className="filters-buttons-group">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-card-img">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-card-badge">
                    {categories.find(c => c.id === product.category)?.name}
                  </span>
                </div>
                <div className="product-card-body">
                  <h3>{product.name}</h3>
                  <p className="product-card-desc">{product.description}</p>
                  <div className="product-card-actions">
                    <button 
                      className="btn-text-link"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Especificações <ChevronRight size={16} />
                    </button>
                    <a
                      href={getWhatsAppLink(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-accent btn-sm btn-icon"
                    >
                      <MessageCircle size={16} /> Orçamento
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products-found">
              <p>Nenhum produto cadastrado nesta categoria no momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>
              <X size={24} />
            </button>
            <div className="modal-grid">
              <div className="modal-img-col">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>
              <div className="modal-info-col">
                <span className="modal-category">
                  {categories.find(c => c.id === selectedProduct.category)?.name}
                </span>
                <h2>{selectedProduct.name}</h2>
                <p className="modal-desc">{selectedProduct.description}</p>
                
                <h3 className="specs-title">Ficha Técnica</h3>
                <table className="specs-table">
                  <tbody>
                    {Object.entries(selectedProduct.specs).map(([key, value]) => (
                      <tr key={key}>
                        <td className="spec-name">{key.replace('_', ' ').toUpperCase()}</td>
                        <td className="spec-val">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="modal-actions-row">
                  <a
                    href={getWhatsAppLink(selectedProduct.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-icon w-full"
                  >
                    <MessageCircle size={18} /> Solicitar Cotação por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
