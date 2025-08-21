import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-photo">
      <div className="container-artworld">
        <div className="footer-content">
          <div className="footer-section">
            <h3>West Photographer</h3>
            <p className="caption-text" style={{ marginBottom: 'var(--spacing-md)' }}>
              Family & portrait photography in Stone Mountain & Atlanta.
              Clean, true-to-you images. Simple booking. Fast turnaround.
            </p>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'center' }}>
              <a
                href="https://www.instagram.com/west_photograph/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  background: 'var(--color-primary)',
                  color: 'var(--color-white)',
                  borderRadius: 'var(--border-radius)',
                  textDecoration: 'none',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/services">Services & Booking</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/legal">Privacy & Terms</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
              <a 
                href="tel:470-506-8368"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-xs)',
                  color: 'var(--color-gray-600)',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={e => e.target.style.color = 'var(--color-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--color-gray-600)'}
              >
                <Phone size={16} />
                470-506-8368
              </a>
              <a 
                href="mailto:westonuwumuremyi@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-xs)',
                  color: 'var(--color-gray-600)',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={e => e.target.style.color = 'var(--color-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--color-gray-600)'}
              >
                <Mail size={16} />
                westonuwumuremyi@gmail.com
              </a>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-xs)',
                color: 'var(--color-gray-600)'
              }}>
                <MapPin size={16} />
                Stone Mountain / Atlanta, GA
              </div>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 'var(--spacing-xl)',
          paddingTop: 'var(--spacing-lg)',
          borderTop: '1px solid var(--color-gray-200)',
          textAlign: 'center'
        }}>
          <p className="caption-text">
            © 2025 West Photographer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;