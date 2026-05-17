import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    tier: {
      type: String,
      enum: ['free', 'pro', 'enterprise'],
      default: 'free'
    },
    status: {
      type: String,
      enum: ['active', 'canceled', 'expired'],
      default: 'active'
    },
    monthlyCredits: {
      type: Number,
      default: 0
    },
    creditsUsed: {
      type: Number,
      default: 0
    },
    price: {
      type: Number,
      default: 0
    },
    stripeSubscriptionId: {
      type: String,
      default: null
    },
    startDate: {
      type: Date,
      default: Date.now
    },
    endDate: {
      type: Date,
      default: null
    },
    renewalDate: {
      type: Date,
      default: null
    },
    autoRenew: {
      type: Boolean,
      default: true
    },
    features: {
      advancedModels: Boolean,
      fasterGeneration: Boolean,
      prioritySupport: Boolean,
      apiAccess: Boolean
    }
  },
  { timestamps: true }
);

export default mongoose.model('Subscription', subscriptionSchema);
