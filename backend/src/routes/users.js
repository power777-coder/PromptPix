import express from 'express';
import * as userController from '../controllers/userController.js';
import authenticate from '../middleware/auth.js';

const router = express.Router();

router.get('/profile', authenticate, userController.getUserProfile);
router.patch('/profile', authenticate, userController.updateUserProfile);
router.get('/credits', authenticate, userController.getCredits);
router.post('/credits/add', authenticate, userController.addCredits);

export default router;
