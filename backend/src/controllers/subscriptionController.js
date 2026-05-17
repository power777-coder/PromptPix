import User from '../models/User.js';
import Subscription from '../models/Subscription.js';

// Note: Razorpay implementation would require npm install razorpay
// For now, this is a mock implementation for development
// Install with: npm install razorpay

const SUBSCRIPTION_PLANS = {
  pro: {
    price: 99900, // ₹999 in paise
    credits: 100,
    maxGenerationsPerDay: 50,
    features: { advancedModels: true, fasterGeneration: true, prioritySupport: false, apiAccess: false }
  },
  enterprise: {
    price: 299900, // ₹2999 in paise
    credits: 500,
    maxGenerationsPerDay: 500,
    features: { advancedModels: true, fasterGeneration: true, prioritySupport: true, apiAccess: true }
  }
};

export const createCheckoutSession = async (req, res) => {
  try {
    const { plan } = req.body;
    const userId = req.userId;

    if (!SUBSCRIPTION_PLANS[plan]) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const planDetails = SUBSCRIPTION_PLANS[plan];

    // Create order ID (in test mode, you would use Razorpay SDK)
    const orderId = `order_${Date.now()}_${userId}`;

    res.json({
      orderId: orderId,
      amount: planDetails.price,
      currency: 'INR',
      description: `PromptPix ${plan.toUpperCase()} Plan - ${planDetails.credits} Credits/Month`,
      userEmail: user.email,
      userName: user.name
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSubscriptionStatus = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const subscription = await Subscription.findById(user.subscription);

    res.json({
      tier: user.subscriptionTier,
      credits: user.credits,
      subscription: subscription || null,
      maxGenerationsPerDay: user.maxGenerationsPerDay
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const cancelSubscription = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const subscription = await Subscription.findById(user.subscription);
    if (!subscription) {
      return res.status(400).json({ error: 'No active subscription' });
    }

    subscription.status = 'canceled';
    await subscription.save();

    user.subscriptionTier = 'free';
    user.subscription = null;
    user.maxGenerationsPerDay = 5;
    await user.save();

    res.json({ message: 'Subscription canceled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const handleWebhook = async (req, res) => {
  try {
    // Razorpay webhook handling would go here
    // For now, this is a placeholder
    res.json({ received: true });
  } catch (error) {
    res.status(400).json({ error: 'Webhook processing failed' });
  }
};

// Helper function to create subscription (to be called after successful payment)
export async function createSubscriptionFromPayment(userId, plan, paymentId) {
  const user = await User.findById(userId);
  if (!user) return;

  const planDetails = SUBSCRIPTION_PLANS[plan];

  let subscription = await Subscription.findOne({ user: userId });
  if (!subscription) {
    subscription = new Subscription({ user: userId });
  }

  subscription.tier = plan;
  subscription.status = 'active';
  subscription.monthlyCredits = planDetails.credits;
  subscription.features = planDetails.features;
  subscription.startDate = new Date();
  subscription.renewalDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now
  await subscription.save();

  user.subscriptionTier = plan;
  user.subscription = subscription._id;
  user.credits = planDetails.credits;
  user.maxGenerationsPerDay = planDetails.maxGenerationsPerDay;
  await user.save();

  return subscription;
}
