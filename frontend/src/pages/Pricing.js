import React, { useState } from 'react';
import { useAuthStore, useSubscriptionStore } from '../store/index';
import PricingCard from '../components/PricingCard';
import toast from 'react-hot-toast';

const Pricing = () => {
  const { user } = useAuthStore();
  const { checkoutPlan, isLoading } = useSubscriptionStore();
  const [loading, setLoading] = useState(null);

  const plans = [
    {
      name: 'Free',
      price: 0,
      credits: 10,
      features: [
        '10 Credits/month',
        '5 generations/day',
        'Basic models',
        'Standard support'
      ]
    },
    {
      name: 'Pro',
      price: 9.99,
      credits: 100,
      features: [
        '100 Credits/month',
        '50 generations/day',
        'Advanced models',
        'Priority support',
        'Faster generation'
      ],
      isPopular: true
    },
    {
      name: 'Enterprise',
      price: 29.99,
      credits: 500,
      features: [
        '500 Credits/month',
        'Unlimited generations',
        'All models included',
        '24/7 Priority support',
        'API access',
        'Custom integrations'
      ]
    }
  ];

  const handleSelectPlan = async (plan) => {
    if (plan === 'free') {
      toast('You are already on the free plan');
      return;
    }

    setLoading(plan);
    try {
      const response = await checkoutPlan(plan);
      if (response?.sessionId) {
        // Redirect to Stripe checkout
        window.location.href = `https://checkout.stripe.com/pay/${response.sessionId}`;
      }
    } catch (error) {
      toast.error('Failed to initiate checkout');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', padding: '60px 20px' }}>
      <div className="container">
        <h1 style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>
          Simple, Transparent <span className="gradient-text">Pricing</span>
        </h1>
        <p
          style={{
            fontSize: '18px',
            textAlign: 'center',
            color: 'var(--text-secondary)',
            marginBottom: '60px',
            maxWidth: '600px',
            margin: '0 auto 60px'
          }}
        >
          Choose the perfect plan for your creative needs. Upgrade or downgrade anytime.
        </p>

        <div className="grid grid-3" style={{ marginBottom: '60px' }}>
          {plans.map((plan) => (
            <PricingCard
              key={plan.name}
              plan={plan.name}
              price={plan.price}
              credits={plan.credits}
              features={plan.features}
              isPopular={plan.isPopular}
              onSelect={handleSelectPlan}
            />
          ))}
        </div>

        {/* FAQ Section */}
        <div style={{ maxWidth: '800px', margin: '0 auto', marginTop: '80px' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center' }}>Frequently Asked Questions</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card">
              <h3>Do you offer a free trial?</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
                Yes! Start with our free plan which includes 10 credits and 5 generations per day. No credit card required.
              </p>
            </div>

            <div className="card">
              <h3>Can I change my plan anytime?</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
                Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>

            <div className="card">
              <h3>What if I don't use all my credits?</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
                Credits expire at the end of each month. We recommend upgrading to a plan that matches your needs.
              </p>
            </div>

            <div className="card">
              <h3>Is there a refund policy?</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
                We offer a 30-day money-back guarantee. If you're not satisfied, contact our support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
