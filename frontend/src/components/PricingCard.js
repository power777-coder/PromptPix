import React from 'react';
import { FiStar, FiZap, FiTrendingUp } from 'react-icons/fi';

const PricingCard = ({ plan, price, credits, features, isPopular, onSelect }) => {
  return (
    <div
      className="card"
      style={{
        position: 'relative',
        border: isPopular ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
        transform: isPopular ? 'scale(1.05)' : 'scale(1)',
        transition: 'transform 0.3s ease'
      }}
    >
      {isPopular && (
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'var(--primary-color)',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600'
          }}
        >
          MOST POPULAR
        </div>
      )}

      <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>{plan}</h3>
      <div style={{ marginBottom: '20px' }}>
        <span style={{ fontSize: '40px', fontWeight: '700' }}>${price}</span>
        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>/month</span>
      </div>

      <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: '600' }}>
          <FiZap /> {credits} Credits/Month
        </div>
      </div>

      <ul style={{ marginBottom: '20px', listStyle: 'none' }}>
        {features.map((feature, idx) => (
          <li key={idx} style={{ padding: '8px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiStar size={16} color="var(--primary-color)" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => onSelect(plan.toLowerCase())}
        className={isPopular ? 'btn btn-primary' : 'btn btn-outline'}
        style={{ width: '100%' }}
      >
        Get Started
      </button>
    </div>
  );
};

export default PricingCard;
