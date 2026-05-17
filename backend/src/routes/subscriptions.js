import express from 'express';
import * as subscriptionController from '../controllers/subscriptionController.js';
import authenticate from '../middleware/auth.js';

const router = express.Router();

router.post('/checkout', authenticate, subscriptionController.createCheckoutSession);
router.get('/status', authenticate, subscriptionController.getSubscriptionStatus);
router.post('/cancel', authenticate, subscriptionController.cancelSubscription);
router.post('/webhook', express.raw({ type: 'application/json' }), subscriptionController.handleWebhook);

export default router;
