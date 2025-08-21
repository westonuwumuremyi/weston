import React from 'react';
import { MapPin, Camera, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div style={{ marginTop: '80px' }}>
      {/* Header Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h1 className="hero-title fade-in-up">About West Photographer</h1>
            <p className="body-text fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Hi, I'm Weston Uwumuremyi, and I specialize in capturing authentic portraits 
              and lifestyle moments that tell your story.
            </p>
          </div>
        </div>
      </section>

      {/* Main About Section */}
      <section className="section-spacing-large">
        <div className="container-artworld">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'var(--spacing-3xl)' }}>
            <div className="fade-in-up">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&crop=face"
                alt="Weston Uwumuremyi - West Photographer"
                style={{
                  width: '100%',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
                }}
              />
            </div>
            
            <div className="slide-in-left">
              <h2 className="section-title" style={{ marginBottom: 'var(--spacing-md)' }}>
                Hello, I'm Weston
              </h2>
              <p className="body-text" style={{ marginBottom: 'var(--spacing-md)' }}>
                At west_ photograph, I specialize in capturing authentic portraits and lifestyle 
                moments that tell your story. Whether it's family milestones, personal branding, 
                or special celebrations, my goal is to create timeless images filled with emotion 
                and personality.
              </p>
              <p className="body-text" style={{ marginBottom: 'var(--spacing-md)' }}>
                Each session is designed to be fun, stress-free, and full of genuine moments 
                you'll want to treasure forever. I believe the best photos happen when you're 
                comfortable and being yourselves.
              </p>
              <p className="body-text" style={{ marginBottom: 'var(--spacing-xl)' }}>
                Based in the beautiful Stone Mountain and Atlanta area, I'm passionate about 
                creating clean, true-to-you images with simple booking and fast turnaround.
              </p>
              
              <a
                href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}
              >
                <Camera size={18} />
                Book a Session
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">My Approach</h2>
          </div>

          <div className="grid-3">
            {[
              {
                icon: Heart,
                title: 'Authentic Moments',
                description: 'I focus on capturing genuine emotions and real connections, not forced poses. The best photos happen when you\'re being yourselves.'
              },
              {
                icon: Camera,
                title: 'Professional Quality',
                description: 'Every image is carefully edited to bring out the best in your family while maintaining a natural, timeless look.'
              },
              {
                icon: Award,
                title: 'Simple Process',
                description: 'From booking to delivery, I\'ve streamlined everything to be as easy as possible. Focus on enjoying your session.'
              }
            ].map((value, index) => (
              <div 
                key={index}
                className="fade-in-up"
                style={{
                  background: 'var(--color-white)',
                  padding: 'var(--spacing-xl)',
                  borderRadius: 'var(--border-radius)',
                  textAlign: 'center',
                  animationDelay: `${index * 0.2}s`
                }}
              >
                <value.icon size={48} style={{ 
                  color: 'var(--color-accent)', 
                  marginBottom: 'var(--spacing-md)' 
                }} />
                <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                  {value.title}
                </h3>
                <p className="body-text">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">Service Area</h2>
            <p className="body-text fade-in-up">
              Proudly serving families throughout the Stone Mountain and Atlanta metro area
            </p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="grid-2">
              <div className="fade-in-up" style={{
                background: 'var(--color-white)',
                border: '1px solid var(--color-gray-200)',
                borderRadius: 'var(--border-radius)',
                padding: 'var(--spacing-xl)',
                textAlign: 'center'
              }}>
                <MapPin size={32} style={{ 
                  color: 'var(--color-accent)', 
                  marginBottom: 'var(--spacing-md)' 
                }} />
                <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                  Primary Location
                </h3>
                <p className="body-text">
                  Stone Mountain Park<br />
                  Stone Mountain, GA
                </p>
                <p className="caption-text" style={{ marginTop: 'var(--spacing-sm)' }}>
                  Beautiful scenic backgrounds perfect for family portraits
                </p>
              </div>

              <div className="fade-in-up" style={{
                background: 'var(--color-white)',
                border: '1px solid var(--color-gray-200)',
                borderRadius: 'var(--border-radius)',
                padding: 'var(--spacing-xl)',
                textAlign: 'center',
                animationDelay: '0.2s'
              }}>
                <MapPin size={32} style={{ 
                  color: 'var(--color-accent)', 
                  marginBottom: 'var(--spacing-md)' 
                }} />
                <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                  Service Area
                </h3>
                <p className="body-text">
                  Atlanta Metro Area<br />
                  Including surrounding suburbs
                </p>
                <p className="caption-text" style={{ marginTop: 'var(--spacing-sm)' }}>
                  Contact me for sessions outside Stone Mountain Park
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld">
          <div style={{ textAlign: 'center' }}>
            <h2 className="section-title fade-in-up" style={{ marginBottom: 'var(--spacing-md)' }}>
              Why Choose West Photographer?
            </h2>
            
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="grid-2" style={{ marginTop: 'var(--spacing-2xl)' }}>
                {[
                  {
                    title: 'Fast Turnaround',
                    description: 'Receive your fully edited photos within 1-2 weeks, not months'
                  },
                  {
                    title: 'Simple Booking',
                    description: 'Easy online scheduling with secure payment and instant confirmation'
                  },
                  {
                    title: 'Local Expertise',
                    description: 'Deep knowledge of Stone Mountain Park\'s best photo locations'
                  },
                  {
                    title: 'Stress-Free Sessions',
                    description: 'Relaxed, fun sessions that bring out your family\'s natural personality'
                  }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="fade-in-up"
                    style={{
                      padding: 'var(--spacing-md)',
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    <h3 className="artist-name" style={{ 
                      color: 'var(--color-primary)',
                      marginBottom: 'var(--spacing-xs)'
                    }}>
                      {item.title}
                    </h3>
                    <p className="body-text">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing" style={{ 
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-gray-700) 100%)',
        color: 'var(--color-white)'
      }}>
        <div className="container-artworld" style={{ textAlign: 'center' }}>
          <h2 className="section-title fade-in-up" style={{ color: 'var(--color-white)' }}>
            Let's Create Beautiful Memories Together
          </h2>
          <p className="body-text fade-in-up" style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            maxWidth: '600px', 
            margin: '0 auto var(--spacing-xl)' 
          }}>
            Ready to capture your family's authentic moments at Stone Mountain Park? 
            Let's chat about your vision and create something beautiful together.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-md)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a
              href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary fade-in-up"
              style={{
                background: 'var(--color-white)',
                color: 'var(--color-primary)'
              }}
            >
              Book Your Session
            </a>
            <a
              href="/contact"
              className="btn-secondary fade-in-up"
              style={{
                borderColor: 'var(--color-white)',
                color: 'var(--color-white)'
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;