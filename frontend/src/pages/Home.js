import React from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiImage, FiShield, FiStar } from 'react-icons/fi';

const Home = () => {
  const examples = [
    'Cyberpunk city at sunset',
    'Minimalist nature poster',
    'Fantasy portrait of a robot',
    'Abstract neon landscape'
  ];

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-content">
          <div>
            <p className="eyebrow">AI Visuals for Every Creator</p>
            <h1>Create stunning marketing visuals, social posts, and concept art in seconds.</h1>
            <p className="hero-copy">
              PromptPix combines smart prompt guidance, fast image generation, and clean project management in one modern app.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary hero-btn">
                Start for Free
              </Link>
              <Link to="/pricing" className="btn btn-outline hero-btn">
                Explore Plans
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-pill">Top rated AI image studio</div>
            <div className="hero-card-preview">
              <div className="hero-card-text">Generate images from prompts, preview instantly, and download with one click.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading">
            <h2>Built for creators who want fast, beautiful results.</h2>
            <p className="text-muted">
              Use PromptPix for social content, ads, blog artwork, presentations, and client stories.
            </p>
          </div>

          <div className="grid grid-3">
            <div className="card feature-card">
              <FiZap size={32} className="feature-icon" />
              <h3>Fast image generation</h3>
              <p className="text-muted">Create polished imagery in seconds with intelligent defaults and powerful models.</p>
            </div>
            <div className="card feature-card">
              <FiImage size={32} className="feature-icon" />
              <h3>Flexible styles</h3>
              <p className="text-muted">Choose from realistic, artistic, cartoon, abstract, and more creative directions.</p>
            </div>
            <div className="card feature-card">
              <FiShield size={32} className="feature-icon" />
              <h3>Safe & secure</h3>
              <p className="text-muted">Your generated artwork is private and available only in your dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block section-alt">
        <div className="container grid grid-2">
          <div>
            <h2>How it works</h2>
            <div className="card process-card">
              <div>
                <strong>1.</strong> Enter a text prompt.
              </div>
              <div className="text-muted">Describe the scene, style, and color palette you want.</div>
            </div>
            <div className="card process-card">
              <div>
                <strong>2.</strong> Fine-tune settings.
              </div>
              <div className="text-muted">Pick a model, resolution, and artistic style.</div>
            </div>
            <div className="card process-card">
              <div>
                <strong>3.</strong> Download or reuse.
              </div>
              <div className="text-muted">Save your favorite designs and generate more variations.</div>
            </div>
          </div>

          <div>
            <h2>Inspiration prompts</h2>
            <div className="prompt-grid">
              {examples.map((text) => (
                <div key={text} className="prompt-chip">
                  <FiStar /> {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
