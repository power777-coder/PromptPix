import express from 'express';
import * as generationController from '../controllers/generationController.js';
import authenticate from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, generationController.createGeneration);
router.get('/', authenticate, generationController.getGenerations);
router.get('/:id', authenticate, generationController.getGeneration);
router.patch('/:id/like', authenticate, generationController.likeGeneration);
router.delete('/:id', authenticate, generationController.deleteGeneration);

export default router;
