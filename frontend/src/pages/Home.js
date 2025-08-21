import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Star, ArrowRight, Instagram } from 'lucide-react';
import { serviceData, testimonialsData, instagramFeed } from '../mockData';

const Home = () => {
  return (
    <div style={{ marginTop: '80px' }}>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">
            Family & portrait photography in Stone Mountain & Atlanta
          </h1>
          <p className="hero-subtitle body-text">
            Clean, true-to-you images. Simple booking. Fast turnaround.
          </p>
          <div className="hero-cta">
            <a
              href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book Now
            </a>
            <Link to="/portfolio" className="btn-secondary">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Service Highlight */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">Signature Mini Family Session</h2>
            <p className="body-text fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
              {serviceData.signatureMini.description}
            </p>
          </div>

          <div className="service-card fade-in-up" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="type-indicator" style={{ marginBottom: 'var(--spacing-md)' }}>
              Featured Package
            </div>
            <h3 className="artist-name">{serviceData.signatureMini.name}</h3>
            <div className="service-price">${serviceData.signatureMini.price}</div>
            
            <div className="grid-2" style={{ marginBottom: 'var(--spacing-xl)' }}>
              <div>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                  What's Included:
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {serviceData.signatureMini.features.map((feature, index) => (
                    <li key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-xs)',
                      marginBottom: 'var(--spacing-xs)',
                      color: 'var(--color-gray-700)'
                    }}>
                      <Camera size={16} style={{ color: 'var(--color-accent)' }} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                  Booking Details:
                </h4>
                <div className="caption-text">
                  <p>📍 {serviceData.signatureMini.location}</p>
                  <p>⏱️ {serviceData.signatureMini.duration} of photography</p>
                  <p>💳 {serviceData.signatureMini.booking.note}</p>
                </div>
              </div>
            </div>

            <a
              href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}
            >
              Book This Session <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">Recent Work</h2>
            <p className="body-text fade-in-up">
              Follow <a 
                href="https://www.instagram.com/west_photograph/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--color-accent)', textDecoration: 'none' }}
              >
                @west_photograph
              </a> for the latest sessions and behind-the-scenes moments
            </p>
          </div>

          <div className="grid-3">
            {instagramFeed.map((post, index) => (
              <a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="image-overlay fade-in-up"
                style={{ 
                  textDecoration: 'none',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <img 
                  src={post.imageUrl} 
                  alt={post.caption}
                  style={{ aspectRatio: '1', width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 'var(--spacing-sm)',
                  left: 'var(--spacing-sm)',
                  right: 'var(--spacing-sm)',
                  background: 'rgba(255, 255, 255, 0.9)',
                  padding: 'var(--spacing-sm)',
                  borderRadius: 'var(--border-radius)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-xs)',
                  transform: 'translateY(100%)',
                  transition: 'transform 0.3s ease'
                }}>
                  <Instagram size={16} />
                  <span className="caption-text" style={{ color: 'var(--color-primary)' }}>
                    {post.caption}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-xl)' }}>
            <a
              href="https://www.instagram.com/west_photograph/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}
            >
              <Instagram size={18} />
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">What Families Say</h2>
          </div>

          <div className="grid-3">
            {testimonialsData.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="fade-in-up"
                style={{
                  background: 'var(--color-white)',
                  padding: 'var(--spacing-xl)',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animationDelay: `${index * 0.2}s`
                }}
              >
                <div style={{ display: 'flex', marginBottom: 'var(--spacing-md)' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      style={{ color: '#FFD700', fill: '#FFD700' }} 
                    />
                  ))}
                </div>
                
                <p className="body-text" style={{ 
                  marginBottom: 'var(--spacing-md)', 
                  fontStyle: 'italic',
                  color: 'var(--color-gray-600)'
                }}>
                  "{testimonial.text}"
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: '600', color: 'var(--color-primary)' }}>
                      {testimonial.name}
                    </div>
                    <div className="caption-text">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-spacing" style={{ 
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-gray-700) 100%)',
        color: 'var(--color-white)'
      }}>
        <div className="container-artworld" style={{ textAlign: 'center' }}>
          <h2 className="section-title fade-in-up" style={{ color: 'var(--color-white)' }}>
            Ready to Book Your Session?
          </h2>
          <p className="body-text fade-in-up" style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            maxWidth: '600px', 
            margin: '0 auto var(--spacing-xl)' 
          }}>
            Simple online booking, $50 retainer, and beautiful photos delivered fast. 
            Let's capture your family's authentic moments at Stone Mountain Park.
          </p>
          <a
            href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary fade-in-up"
            style={{
              background: 'var(--color-white)',
              color: 'var(--color-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--spacing-xs)'
            }}
          >
            Book Your Session Now <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;