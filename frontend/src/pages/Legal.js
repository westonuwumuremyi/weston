import React from 'react';
import { Shield, FileText, Eye, Lock } from 'lucide-react';

const Legal = () => {
  return (
    <div style={{ marginTop: '80px' }}>
      {/* Header Section */}
      <section className="section-spacing">
        <div className="container-artworld">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
            <h1 className="hero-title fade-in-up">Privacy & Terms</h1>
            <p className="body-text fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Your privacy is important to us. Here's how we handle your information 
              and the terms of our photography services.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Section */}
      <section className="section-spacing-large">
        <div className="container-artworld">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            
            <div className="fade-in-up" style={{
              background: 'var(--color-white)',
              border: '1px solid var(--color-gray-200)',
              borderRadius: 'var(--border-radius)',
              padding: 'var(--spacing-2xl)',
              marginBottom: 'var(--spacing-2xl)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                <Shield size={32} style={{ color: 'var(--color-accent)' }} />
                <h2 className="section-title">Privacy Policy</h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Information We Collect
                  </h3>
                  <p className="body-text">
                    We collect information you provide directly to us, such as when you book a session, 
                    contact us, or interact with our services. This may include your name, email address, 
                    phone number, and any messages you send us.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    How We Use Your Information
                  </h3>
                  <ul style={{ 
                    color: 'var(--color-gray-700)', 
                    paddingLeft: 'var(--spacing-lg)',
                    lineHeight: 1.6
                  }}>
                    <li>To provide, maintain, and improve our photography services</li>
                    <li>To process bookings and communicate about your sessions</li>
                    <li>To send you photos and session-related information</li>
                    <li>To respond to your comments, questions, and requests</li>
                    <li>To comply with legal obligations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Photo Usage Rights
                  </h3>
                  <p className="body-text">
                    By booking a session with West Photographer, you grant us permission to use your 
                    photos for marketing and portfolio purposes on our website, social media, and 
                    promotional materials. If you prefer your photos not be used publicly, please 
                    let us know in writing.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Information Security
                  </h3>
                  <p className="body-text">
                    We take reasonable measures to protect your personal information against loss, 
                    theft, and unauthorized use, disclosure, or modification. However, no security 
                    system is impenetrable, and we cannot guarantee the security of our systems.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Third-Party Services
                  </h3>
                  <p className="body-text">
                    We use Pixieset for booking and photo delivery. Your information may be shared 
                    with these service providers as necessary to provide our services. These 
                    third parties have their own privacy policies governing their use of your information.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Contact Us About Privacy
                  </h3>
                  <p className="body-text">
                    If you have any questions about this Privacy Policy, please contact us at 
                    westonuwumuremyi@gmail.com or call 470-506-8368.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms of Service */}
            <div className="fade-in-up" style={{
              background: 'var(--color-white)',
              border: '1px solid var(--color-gray-200)',
              borderRadius: 'var(--border-radius)',
              padding: 'var(--spacing-2xl)',
              marginBottom: 'var(--spacing-2xl)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                <FileText size={32} style={{ color: 'var(--color-accent)' }} />
                <h2 className="section-title">Terms of Service</h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Booking and Payment
                  </h3>
                  <p className="body-text">
                    A $50 non-refundable retainer is required to secure your session date. The remaining 
                    balance of $150 is due after your session. Payment can be made via the methods 
                    specified in your booking confirmation.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Cancellation and Rescheduling
                  </h3>
                  <p className="body-text">
                    If you need to reschedule, please provide at least 48 hours notice. Weather-related 
                    rescheduling is provided at no additional charge. Cancellations with less than 24 
                    hours notice may forfeit the retainer fee.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Session Deliverables
                  </h3>
                  <p className="body-text">
                    Your Signature Mini Family Session includes 35 minutes of photography and 20 
                    fully edited, high-resolution digital images. Photos will be delivered within 
                    1-2 weeks via digital gallery.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Copyright and Usage
                  </h3>
                  <p className="body-text">
                    West Photographer retains copyright to all images. Clients receive a personal 
                    use license for their photos. Commercial use requires written permission. 
                    West Photographer reserves the right to use images for portfolio and marketing purposes.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Liability
                  </h3>
                  <p className="body-text">
                    West Photographer's liability is limited to the amount paid for services. 
                    Clients participate in sessions at their own risk and are responsible for 
                    the safety and behavior of all attendees.
                  </p>
                </div>

                <div>
                  <h3 className="artist-name" style={{ marginBottom: 'var(--spacing-sm)' }}>
                    Force Majeure
                  </h3>
                  <p className="body-text">
                    Neither party shall be liable for delays or failures in performance due to 
                    circumstances beyond their reasonable control, including but not limited to 
                    acts of God, weather, or government restrictions.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Protection */}
            <div className="fade-in-up" style={{
              background: 'var(--color-gray-100)',
              padding: 'var(--spacing-2xl)',
              borderRadius: 'var(--border-radius)',
              textAlign: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                <Lock size={24} style={{ color: 'var(--color-accent)' }} />
                <h3 className="artist-name">Your Data is Protected</h3>
              </div>
              <p className="body-text" style={{ maxWidth: '500px', margin: '0 auto' }}>
                We use industry-standard security measures to protect your personal information 
                and ensure your privacy is maintained throughout our relationship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-spacing" style={{ background: 'var(--color-gray-100)' }}>
        <div className="container-artworld" style={{ textAlign: 'center' }}>
          <h2 className="section-title fade-in-up" style={{ marginBottom: 'var(--spacing-md)' }}>
            Questions About Our Policies?
          </h2>
          <p className="body-text fade-in-up" style={{ 
            maxWidth: '600px', 
            margin: '0 auto var(--spacing-xl)' 
          }}>
            If you have any questions about our privacy policy or terms of service, 
            please don't hesitate to reach out. We're here to help.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-md)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a
              href="mailto:westonuwumuremyi@gmail.com"
              className="btn-primary fade-in-up"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}
            >
              <Eye size={18} />
              Email Us
            </a>
            <a
              href="tel:470-506-8368"
              className="btn-secondary fade-in-up"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}
            >
              <Shield size={18} />
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section style={{ padding: 'var(--spacing-lg) 0', background: 'var(--color-white)' }}>
        <div className="container-artworld" style={{ textAlign: 'center' }}>
          <p className="caption-text">
            Last updated: August 2025 • West Photographer • Stone Mountain, GA
          </p>
        </div>
      </section>
    </div>
  );
};

export default Legal;