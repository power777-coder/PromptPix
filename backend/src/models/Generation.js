import mongoose from 'mongoose';

const generationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    prompt: {
      type: String,
      required: true
    },
    imageUrl: {
      type: String,
      default: null
    },
    imageData: {
      type: String,
      default: null // Base64 or URL to generated image
    },
    model: {
      type: String,
      enum: ['hugging-face', 'replicate'],
      default: 'hugging-face'
    },
    resolution: {
      type: String,
      enum: ['1024x1024', '1792x1024', '1024x1792', '512x512', '768x768'],
      default: '1024x1024'
    },
    style: {
      type: String,
      default: 'realistic'
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending'
    },
    creditsCost: {
      type: Number,
      default: 1
    },
    generatedAt: {
      type: Date,
      default: Date.now
    },
    processingTime: {
      type: Number, // in milliseconds
      default: null
    },
    isLiked: {
      type: Boolean,
      default: false
    },
    isPublic: {
      type: Boolean,
      default: false
    },
    downloads: {
      type: Number,
      default: 0
    },
    errorMessage: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model('Generation', generationSchema);
