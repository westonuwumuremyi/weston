import React from 'react';
import { serviceData } from '../mockData';
import { Camera, MapPin, Clock, Image, ArrowRight, Calendar } from 'lucide-react';

const Services = () => {
  const service = serviceData.signatureMini;

  return (
    <div style={{ marginTop: '80px' }}>
      {/* Header Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h1 className="hero-title fade-in-up">Services & Booking</h1>
            <p className="body-text fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Professional family and portrait photography in Stone Mountain & Atlanta. 
              Simple booking, beautiful results.
            </p>
          </div>
        </div>
      </section>

      {/* Main Service Package */}
      <section className="section-spacing-large">
        <div className="container-artworld">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="service-card fade-in-up" style={{
              padding: 'var(--spacing-3xl)',
              border: '3px solid var(--color-primary)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                <div className="type-indicator" style={{
                  background: 'var(--color-primary)',
                  color: 'var(--color-white)',
                  marginBottom: 'var(--spacing-md)',
                  display: 'inline-block'
                }}>
                  Most Popular
                </div>
                <h2 className="section-title">{service.name}</h2>
                <div className="service-price" style={{ fontSize: '3rem', margin: 'var(--spacing-md) 0' }}>
                  ${service.price}
                </div>
                <p className="body-text" style={{ maxWidth: '500px', margin: '0 auto' }}>
                  {service.description}
                </p>
              </div>

              {/* Service Details Grid */}
              <div className="grid-2" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                <div>
                  <h3 style={{ 
                    color: 'var(--color-primary)', 
                    marginBottom: 'var(--spacing-md)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)'
                  }}>
                    <Camera size={20} />
                    What's Included
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {service.features.map((feature, index) => (
                      <li key={index} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-sm)',
                        color: 'var(--color-gray-700)'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          background: 'var(--color-accent)',
                          borderRadius: '50%',
                          marginTop: '0.5rem',
                          flexShrink: 0
                        }}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 style={{ 
                    color: 'var(--color-primary)', 
                    marginBottom: 'var(--spacing-md)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)'
                  }}>
                    <MapPin size={20} />
                    Session Details
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                      <Clock size={16} style={{ color: 'var(--color-accent)' }} />
                      <span>{service.duration} of photography</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                      <Image size={16} style={{ color: 'var(--color-accent)' }} />
                      <span>{service.deliverables}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-sm)' }}>
                      <MapPin size={16} style={{ color: 'var(--color-accent)', marginTop: '2px' }} />
                      <span>{service.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div style={{
                background: 'var(--color-gray-100)',
                padding: 'var(--spacing-xl)',
                borderRadius: 'var(--border-radius)',
                marginBottom: 'var(--spacing-2xl)'
              }}>
                <h3 style={{ 
                  color: 'var(--color-primary)', 
                  marginBottom: 'var(--spacing-md)',
                  textAlign: 'center'
                }}>
                  Simple Pricing
                </h3>
                <div style={{ textAlign: 'center' }}>
                  <p className="body-text" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    💳 ${service.booking.retainer} retainer to secure your date
                  </p>
                  <p className="body-text" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    💰 ${service.booking.balance} due after your session
                  </p>
                  <p className="caption-text" style={{ fontStyle: 'italic' }}>
                    Total: ${service.price} • No hidden fees • Fast turnaround
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div style={{ textAlign: 'center' }}>
                <a
                  href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    fontSize: '1rem',
                    padding: '1rem 2.5rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                  }}
                >
                  <Calendar size={20} />
                  Book This Session Now
                  <ArrowRight size={20} />
                </a>
                <p className="caption-text" style={{ marginTop: 'var(--spacing-md)' }}>
                  Secure booking • Online calendar • Instant confirmation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">How It Works</h2>
            <p className="body-text fade-in-up">Simple steps to beautiful family photos</p>
          </div>

          <div className="grid-3">
            {[
              {
                step: '1',
                title: 'Book Online',
                description: 'Choose your date and pay $50 retainer through our secure booking system.',
                icon: Calendar
              },
              {
                step: '2',
                title: 'Your Session',
                description: '35 minutes of relaxed photography at beautiful Stone Mountain Park.',
                icon: Camera
              },
              {
                step: '3',
                title: 'Receive Photos',
                description: 'Get 20 fully edited, high-resolution images within 1-2 weeks.',
                icon: Image
              }
            ].map((item, index) => (
              <div 
                key={item.step}
                className="fade-in-up"
                style={{
                  background: 'var(--color-white)',
                  padding: 'var(--spacing-xl)',
                  borderRadius: 'var(--border-radius)',
                  textAlign: 'center',
                  position: 'relative',
                  animationDelay: `${index * 0.2}s`
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'var(--color-primary)',
                  color: 'var(--color-white)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto var(--spacing-md)',
                  fontSize: '1.5rem',
                  fontWeight: '600'
                }}>
                  {item.step}
                </div>
                <item.icon size={32} style={{ 
                  color: 'var(--color-accent)', 
                  marginBottom: 'var(--spacing-md)' 
                }} />
                <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                  {item.title}
                </h3>
                <p className="body-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h2 className="section-title fade-in-up">Frequently Asked Questions</h2>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {[
              {
                question: "What if the weather doesn't cooperate?",
                answer: "We'll work together to reschedule to a mutually convenient time at no additional charge. Stone Mountain Park offers some covered areas, but we want optimal conditions for your photos."
              },
              {
                question: "How long until I receive my photos?",
                answer: "You'll typically receive your 20 fully edited, high-resolution images within 1-2 weeks after your session. We pride ourselves on fast turnaround!"
              },
              {
                question: "What should we wear?",
                answer: "Coordinating colors work better than exact matching. Neutral tones, earth colors, and pastels look beautiful at Stone Mountain. Avoid busy patterns and neon colors."
              },
              {
                question: "Can we add more family members?",
                answer: "The session pricing includes immediate family members. For larger groups, please reach out and we can discuss options that work best for everyone."
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="fade-in-up"
                style={{
                  background: 'var(--color-white)',
                  border: '1px solid var(--color-gray-200)',
                  borderRadius: 'var(--border-radius)',
                  padding: 'var(--spacing-xl)',
                  marginBottom: 'var(--spacing-md)',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                  {faq.question}
                </h3>
                <p className="body-text">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-spacing" style={{ 
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-gray-700) 100%)',
        color: 'var(--color-white)'
      }}>
        <div className="container-artworld" style={{ textAlign: 'center' }}>
          <h2 className="section-title fade-in-up" style={{ color: 'var(--color-white)' }}>
            Ready to Book?
          </h2>
          <p className="body-text fade-in-up" style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            maxWidth: '500px', 
            margin: '0 auto var(--spacing-xl)' 
          }}>
            Available dates fill up quickly. Secure your Stone Mountain family session today.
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
            <Calendar size={18} />
            Book Your Session
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;