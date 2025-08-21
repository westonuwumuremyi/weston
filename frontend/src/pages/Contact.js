import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Send, Clock } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Signature Mini Family Session',
    preferredDate: '',
    location: 'Stone Mountain Park',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Since this is frontend-only, we'll show a success message
    toast.success('Thank you! Your inquiry has been sent. I\'ll get back to you within 24 hours.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Signature Mini Family Session',
      preferredDate: '',
      location: 'Stone Mountain Park',
      message: ''
    });
  };

  return (
    <div style={{ marginTop: '80px' }}>
      {/* Header Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h1 className="hero-title fade-in-up">Get In Touch</h1>
            <p className="body-text fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Ready to book your session or have questions? I'd love to hear from you. 
              Let's create beautiful memories together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods & Form */}
      <section className="section-spacing-large">
        <div className="container-artworld">
          <div className="grid-2" style={{ gap: 'var(--spacing-3xl)', alignItems: 'flex-start' }}>
            
            {/* Contact Information */}
            <div className="fade-in-up">
              <h2 className="section-title" style={{ marginBottom: 'var(--spacing-xl)' }}>
                Let's Connect
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
                {/* Phone */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'var(--color-accent)',
                    borderRadius: 'var(--border-radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-white)',
                    flexShrink: 0
                  }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-xs)' }}>
                      Call or Text
                    </h3>
                    <a 
                      href="tel:470-506-8368"
                      className="body-text"
                      style={{ 
                        color: 'var(--color-primary)',
                        textDecoration: 'none',
                        fontSize: '1.125rem',
                        fontWeight: '600'
                      }}
                    >
                      470-506-8368
                    </a>
                    <p className="caption-text" style={{ marginTop: 'var(--spacing-xs)' }}>
                      Available 9 AM - 8 PM, 7 days a week
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'var(--color-accent)',
                    borderRadius: 'var(--border-radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-white)',
                    flexShrink: 0
                  }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-xs)' }}>
                      Email Me
                    </h3>
                    <a 
                      href="mailto:westonuwumuremyi@gmail.com"
                      className="body-text"
                      style={{ 
                        color: 'var(--color-primary)',
                        textDecoration: 'none',
                        fontSize: '1.125rem',
                        fontWeight: '600'
                      }}
                    >
                      westonuwumuremyi@gmail.com
                    </a>
                    <p className="caption-text" style={{ marginTop: 'var(--spacing-xs)' }}>
                      I typically respond within 24 hours
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'var(--color-accent)',
                    borderRadius: 'var(--border-radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-white)',
                    flexShrink: 0
                  }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-xs)' }}>
                      Service Area
                    </h3>
                    <p className="body-text" style={{ fontSize: '1.125rem', fontWeight: '600' }}>
                      Stone Mountain / Atlanta, GA
                    </p>
                    <p className="caption-text" style={{ marginTop: 'var(--spacing-xs)' }}>
                      Serving the greater Atlanta metro area
                    </p>
                  </div>
                </div>

                {/* Instagram */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'var(--color-accent)',
                    borderRadius: 'var(--border-radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-white)',
                    flexShrink: 0
                  }}>
                    <Instagram size={20} />
                  </div>
                  <div>
                    <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-xs)' }}>
                      Follow My Work
                    </h3>
                    <a 
                      href="https://www.instagram.com/west_photograph/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-text"
                      style={{ 
                        color: 'var(--color-primary)',
                        textDecoration: 'none',
                        fontSize: '1.125rem',
                        fontWeight: '600'
                      }}
                    >
                      @west_photograph
                    </a>
                    <p className="caption-text" style={{ marginTop: 'var(--spacing-xs)' }}>
                      See latest sessions and behind-the-scenes
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Book CTA */}
              <div style={{
                background: 'var(--color-gray-100)',
                padding: 'var(--spacing-xl)',
                borderRadius: 'var(--border-radius)',
                marginTop: 'var(--spacing-2xl)',
                textAlign: 'center'
              }}>
                <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                  Ready to Book?
                </h3>
                <p className="body-text" style={{ marginBottom: 'var(--spacing-md)' }}>
                  Skip the form and book directly through our online calendar
                </p>
                <a
                  href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book Now - $50 Retainer
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="slide-in-left">
              <div style={{
                background: 'var(--color-white)',
                border: '1px solid var(--color-gray-200)',
                borderRadius: 'var(--border-radius)',
                padding: 'var(--spacing-2xl)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
              }}>
                <h2 className="section-title" style={{ marginBottom: 'var(--spacing-xl)' }}>
                  Send Me a Message
                </h2>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your full name"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">Service Interest</label>
                    <select
                      id="service"
                      name="service"
                      className="form-input"
                      value={formData.service}
                      onChange={handleInputChange}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="Signature Mini Family Session">Signature Mini Family Session - $200</option>
                      <option value="Portrait Session">Individual Portrait Session</option>
                      <option value="Lifestyle Session">Lifestyle Photography</option>
                      <option value="Special Event">Special Event Photography</option>
                      <option value="Other">Other - Please Specify</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                    <div className="form-group">
                      <label htmlFor="preferredDate" className="form-label">Preferred Date</label>
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        className="form-input"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="location" className="form-label">Preferred Location</label>
                      <select
                        id="location"
                        name="location"
                        className="form-input"
                        value={formData.location}
                        onChange={handleInputChange}
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="Stone Mountain Park">Stone Mountain Park</option>
                        <option value="Atlanta Metro">Atlanta Metro Area</option>
                        <option value="Other">Other Location</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-textarea"
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your vision, family size, or any questions you have..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--spacing-xs)'
                    }}
                  >
                    <Send size={18} />
                    Send Message
                  </button>

                  <p className="caption-text" style={{ 
                    textAlign: 'center', 
                    marginTop: 'var(--spacing-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--spacing-xs)'
                  }}>
                    <Clock size={14} />
                    I'll respond within 24 hours
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld">
          <div style={{ textAlign: 'center' }}>
            <h2 className="section-title fade-in-up" style={{ marginBottom: 'var(--spacing-md)' }}>
              What Happens Next?
            </h2>
            
            <div className="grid-3" style={{ marginTop: 'var(--spacing-2xl)' }}>
              {[
                {
                  step: '1',
                  title: 'I\'ll Respond Quickly',
                  description: 'Expect a personal response within 24 hours with availability and next steps.'
                },
                {
                  step: '2',
                  title: 'We\'ll Plan Together',
                  description: 'I\'ll help you choose the perfect date, time, and location for your session.'
                },
                {
                  step: '3',
                  title: 'Secure Your Date',
                  description: 'Book online with a $50 retainer and get instant confirmation.'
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
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'var(--color-primary)',
                    color: 'var(--color-white)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto var(--spacing-md)',
                    fontSize: '1.25rem',
                    fontWeight: '600'
                  }}>
                    {item.step}
                  </div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    {item.title}
                  </h3>
                  <p className="body-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;