import Generation from '../models/Generation.js';
import User from '../models/User.js';
import {
  generateImageHuggingFace,
  generateImagePollinations,
  generateImageReplicate
} from '../utils/imageGenerator.js';

export const createGeneration = async (req, res) => {
  try {
    const { prompt, resolution = '1024x1024', style = 'realistic' } = req.body;
    const model = normalizeModel(req.body.model);
    const userId = req.userId;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Get user and check credits
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check daily generation limit
    const resetTime = new Date(user.lastGenerationReset);
    const now = new Date();
    if (now.getDate() !== resetTime.getDate()) {
      user.generationsToday = 0;
      user.lastGenerationReset = now;
    }

    if (user.generationsToday >= user.maxGenerationsPerDay) {
      return res.status(429).json({ error: 'Daily generation limit reached' });
    }

    // Check credits
    const creditCost = user.subscriptionTier === 'free' ? 1 : (user.subscriptionTier === 'pro' ? 0.5 : 0.25);
    if (user.credits < creditCost) {
      return res.status(402).json({ error: 'Insufficient credits' });
    }

    // Create generation record
    const generation = await Generation.create({
      user: userId,
      prompt,
      model,
      resolution,
      style,
      status: 'processing',
      creditsCost: creditCost
    });

    // Deduct credits
    user.credits -= creditCost;
    user.generationsToday += 1;
    await user.save();

    await generateImage(generation._id, prompt, model, resolution, style);
    const updatedGeneration = await Generation.findById(generation._id);

    res.status(201).json({
      message: 'Generation completed',
      generation: {
        _id: updatedGeneration._id,
        prompt: updatedGeneration.prompt,
        model: updatedGeneration.model,
        resolution: updatedGeneration.resolution,
        style: updatedGeneration.style,
        imageUrl: updatedGeneration.imageUrl,
        imageData: updatedGeneration.imageData,
        status: updatedGeneration.status,
        creditsCost: updatedGeneration.creditsCost,
        errorMessage: updatedGeneration.errorMessage,
        createdAt: updatedGeneration.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getGenerations = async (req, res) => {
  try {
    const userId = req.userId;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const generations = await Generation.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Generation.countDocuments({ user: userId });

    res.json({
      generations,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getGeneration = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const generation = await Generation.findById(id);
    if (!generation) {
      return res.status(404).json({ error: 'Generation not found' });
    }

    if (generation.user.toString() !== userId && !generation.isPublic) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(generation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const likeGeneration = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const generation = await Generation.findById(id);
    if (!generation) {
      return res.status(404).json({ error: 'Generation not found' });
    }

    generation.isLiked = !generation.isLiked;
    await generation.save();

    res.json({ message: 'Updated', isLiked: generation.isLiked });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteGeneration = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const generation = await Generation.findById(id);
    if (!generation) {
      return res.status(404).json({ error: 'Generation not found' });
    }

    if (generation.user.toString() !== userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Refund credits
    const user = await User.findById(userId);
    user.credits += generation.creditsCost;
    await user.save();

    await Generation.deleteOne({ _id: id });

    res.json({ message: 'Generation deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Helper function to generate image
function normalizeModel(model) {
  if (model === 'replicate') {
    return 'replicate';
  }

  return 'hugging-face';
}

async function generateImage(generationId, prompt, model, resolution, style) {
  try {
    const startedAt = Date.now();
    let imageUrl;

    if (model === 'hugging-face') {
      imageUrl = await generateImageWithFallback(prompt, resolution, style);
    } else if (model === 'replicate') {
      imageUrl = await generateImageReplicate(prompt);
    } else {
      // Default to Hugging Face
      imageUrl = await generateImageWithFallback(prompt, resolution, style);
    }

    await Generation.updateOne(
      { _id: generationId },
      {
        imageUrl,
        imageData: imageUrl,
        status: 'completed',
        processingTime: Date.now() - startedAt
      }
    );
  } catch (error) {
    console.error('Image generation error:', error);
    await Generation.updateOne(
      { _id: generationId },
      {
        status: 'failed',
        errorMessage: error.message
      }
    );

    const generation = await Generation.findById(generationId).select('user creditsCost');
    if (generation) {
      await User.updateOne(
        { _id: generation.user },
        {
          $inc: {
            credits: generation.creditsCost,
            generationsToday: -1
          }
        }
      );
    }
  }
}

async function generateImageWithFallback(prompt, resolution, style) {
  try {
    return await generateImageHuggingFace(prompt, undefined, resolution, style);
  } catch (error) {
    console.warn('Hugging Face failed, falling back to Pollinations:', error.message);
    return generateImagePollinations(prompt, resolution, style);
  }
}
