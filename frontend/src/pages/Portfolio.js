import React, { useState } from 'react';
import { portfolioData } from '../mockData';
import { X } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = [
    { key: 'all', label: 'All Work' },
    { key: 'family', label: 'Family' },
    { key: 'portraits', label: 'Portraits' },
    { key: 'lifestyle', label: 'Lifestyle' },
    { key: 'events', label: 'Events' }
  ];

  const getFilteredImages = () => {
    if (selectedCategory === 'all') {
      return Object.values(portfolioData).flat();
    }
    return portfolioData[selectedCategory] || [];
  };

  const openLightbox = (image) => {
    setLightboxImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = 'unset';
  };

  const filteredImages = getFilteredImages();

  return (
    <div style={{ marginTop: '80px' }}>
      {/* Header Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h1 className="hero-title fade-in-up">Portfolio</h1>
            <p className="body-text fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
              A collection of authentic moments and genuine connections. Each session 
              tells a unique story through clean, true-to-you imagery.
            </p>
          </div>

          {/* Category Filter */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-2xl)'
          }}>
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={selectedCategory === category.key ? 'btn-primary' : 'btn-secondary'}
                style={{
                  padding: '0.5rem 1.5rem',
                  fontSize: '0.875rem'
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section style={{ paddingBottom: 'var(--spacing-3xl)' }}>
        <div className="container-artworld">
          <div className="portfolio-grid">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="portfolio-item fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => openLightbox(image)}
              >
                <img 
                  src={image.imageUrl} 
                  alt={image.title}
                  loading="lazy"
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.7))',
                  color: 'white',
                  padding: 'var(--spacing-md)',
                  transform: 'translateY(100%)',
                  transition: 'transform 0.3s ease'
                }}>
                  <div className="type-indicator" style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    marginBottom: 'var(--spacing-xs)'
                  }}>
                    {image.category}
                  </div>
                  <h3 style={{ 
                    color: 'white', 
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    margin: 0
                  }}>
                    {image.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-3xl)' }}>
              <p className="body-text">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld" style={{ textAlign: 'center' }}>
          <h2 className="section-title fade-in-up">Love What You See?</h2>
          <p className="body-text fade-in-up" style={{ 
            maxWidth: '500px', 
            margin: '0 auto var(--spacing-xl)' 
          }}>
            Let's create beautiful memories for your family at Stone Mountain Park.
          </p>
          <a
            href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary fade-in-up"
          >
            Book Your Session
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: 'var(--spacing-md)'
        }}>
          <button
            onClick={closeLightbox}
            style={{
              position: 'absolute',
              top: 'var(--spacing-lg)',
              right: 'var(--spacing-lg)',
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              color: 'white',
              padding: 'var(--spacing-sm)',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={e => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            onMouseLeave={e => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            <X size={24} />
          </button>
          
          <div style={{ maxWidth: '90vw', maxHeight: '90vh', textAlign: 'center' }}>
            <img 
              src={lightboxImage.imageUrl} 
              alt={lightboxImage.title}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: 'var(--border-radius)'
              }}
            />
            <div style={{
              color: 'white',
              marginTop: 'var(--spacing-md)',
              maxWidth: '500px',
              margin: 'var(--spacing-md) auto 0'
            }}>
              <div className="type-indicator" style={{
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                marginBottom: 'var(--spacing-xs)',
                display: 'inline-block'
              }}>
                {lightboxImage.category}
              </div>
              <h3 style={{ color: 'white', fontSize: '1.25rem', margin: 0 }}>
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;