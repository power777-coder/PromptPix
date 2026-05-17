import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiZap, FiImage, FiShield } from 'react-icons/fi';

const Home = () => {
  return (
    <div style={{ minHeight: 'calc(100vh - 80px)' }}>
      {/* Hero Section */}
      <section
        style={{
          padding: '100px 20px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(236,72,153,0.1) 100%)'
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: '56px', marginBottom: '20px', fontWeight: '800' }}>
            Create <span className="gradient-text">Stunning Graphics</span> with AI
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--text-secondary)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Transform your creative ideas into beautiful graphics using advanced AI. No design skills required.
          </p>
          <Link to="/register" className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '18px' }}>
            Get Started Free <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '80px 20px' }}>
        <div className="container">
          <h2 style={{ fontSize: '40px', textAlign: 'center', marginBottom: '60px' }}>
            Why Choose <span className="gradient-text">PromptPix</span>
          </h2>

          <div className="grid grid-3">
            <div className="card" style={{ textAlign: 'center' }}>
              <FiZap size={40} style={{ margin: '0 auto 20px', color: 'var(--primary-color)' }} />
              <h3>Lightning Fast</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Generate high-quality images in seconds using state-of-the-art AI models</p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <FiImage size={40} style={{ margin: '0 auto 20px', color: 'var(--secondary-color)' }} />
              <h3>Multiple Styles</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Choose from various art styles, resolutions, and customization options</p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <FiShield size={40} style={{ margin: '0 auto 20px', color: 'var(--success-color)' }} />
              <h3>Your Privacy Matters</h3>
              <p style={{ color: 'var(--text-secondary)' }}>All your creations are private and secure. Full ownership of your graphics</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 20px', textAlign: 'center', background: 'var(--card-bg)', marginTop: '40px' }}>
        <div className="container">
          <h2 style={{ fontSize: '40px', marginBottom: '20px' }}>Ready to Create?</h2>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Join thousands of creators using PromptPix to bring their ideas to life
          </p>
          <Link to="/register" className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '18px' }}>
            Start Creating Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
