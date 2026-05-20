import React from 'react';
import { useSubscriptionStore } from '../store/index';
import PricingCard from '../components/PricingCard';
import toast from 'react-hot-toast';

const Pricing = () => {
  const { checkoutPlan } = useSubscriptionStore();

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

    try {
      const response = await checkoutPlan(plan);
      if (response?.orderId) {
        window.location.href = `/checkout?orderId=${response.orderId}&plan=${plan}`;
      } else {
        toast.success('Plan selected. Proceed to payment.');
      }
    } catch (error) {
      toast.error('Failed to initiate checkout');
    }
  };

  return (
    <div className="page-section" style={{ paddingTop: '60px' }}>
      <div className="container">
        <div className="section-heading center">
          <h1>Simple, transparent pricing for every creator.</h1>
          <p className="text-muted">
            Pick a plan that fits your workflow and scale when you need more power.
          </p>
        </div>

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

        <div className="faq-grid">
          <div className="card">
            <h3>Do you offer a free trial?</h3>
            <p className="text-muted">Yes! Start with our free plan which includes 10 credits and 5 generations per day.</p>
          </div>
          <div className="card">
            <h3>Can I change my plan anytime?</h3>
            <p className="text-muted">Absolutely. Upgrade or downgrade whenever you want, with immediate plan updates.</p>
          </div>
          <div className="card">
            <h3>What happens to unused credits?</h3>
            <p className="text-muted">Unused credits reset each month, so choose the plan that fits your usage.</p>
          </div>
          <div className="card">
            <h3>Need a custom team option?</h3>
            <p className="text-muted">Contact us for enterprise packages, API access, and multi-seat billing.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
