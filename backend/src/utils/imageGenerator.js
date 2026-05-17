import axios from 'axios';
import { InferenceClient } from '@huggingface/inference';

// Generate image using Hugging Face Inference API (COMPLETELY FREE - No Card Required)
export const generateImageHuggingFace = async (
  prompt,
  model = 'black-forest-labs/FLUX.1-dev',
  resolution = '1024x1024',
  style = 'realistic'
) => {
  try {
    const token = process.env.STABLE_DIFFUSION_API_KEY;
    if (!token) {
      throw new Error('Missing STABLE_DIFFUSION_API_KEY');
    }

    const { width, height } = parseResolution(resolution);
    const enhancedPrompt = enhancePrompt(prompt, style);
    const client = new InferenceClient(token);
    const imageBlob = await client.textToImage({
      model,
      inputs: enhancedPrompt,
      parameters: {
        width,
        height,
        num_inference_steps: 28,
        guidance_scale: 7.5,
        negative_prompt: 'blurry, out of focus, low resolution, low quality, smeared, soft details, distorted'
      }
    });

    const contentType = imageBlob.type || 'image/png';
    const buffer = Buffer.from(await imageBlob.arrayBuffer());
    return `data:${contentType};base64,${buffer.toString('base64')}`;
  } catch (error) {
    const message = error.response?.data?.error || error.message || 'Unknown Hugging Face error';
    console.error('Hugging Face API error:', message);
    throw new Error(`Failed to generate image with Hugging Face: ${message}`);
  }
};

export const generateImagePollinations = async (prompt, resolution = '1024x1024', style = 'realistic') => {
  try {
    const { width, height } = parseResolution(resolution);
    const enhancedPrompt = enhancePrompt(prompt, style);
    const url = new URL(`https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}`);

    url.searchParams.set('width', width);
    url.searchParams.set('height', height);
    url.searchParams.set('nologo', 'true');
    url.searchParams.set('enhance', 'true');

    const response = await axios.get(url.toString(), {
      responseType: 'arraybuffer',
      timeout: 55000
    });

    const contentType = response.headers['content-type'] || 'image/jpeg';
    const base64 = Buffer.from(response.data, 'binary').toString('base64');
    return `data:${contentType};base64,${base64}`;
  } catch (error) {
    console.error('Pollinations API error:', error.message);
    throw new Error('Failed to generate image with Pollinations');
  }
};

function parseResolution(resolution) {
  const [rawWidth, rawHeight] = String(resolution).split('x').map(Number);

  return {
    width: Number.isFinite(rawWidth) ? rawWidth : 1024,
    height: Number.isFinite(rawHeight) ? rawHeight : 1024
  };
}

function enhancePrompt(prompt, style) {
  const stylePrompts = {
    realistic: 'realistic, sharp focus, crisp details, high quality, professional photography',
    artistic: 'artistic, sharp details, high quality, polished digital art',
    cartoon: 'cartoon style, clean lines, crisp details, high quality illustration',
    abstract: 'abstract art, crisp shapes, high quality, detailed composition'
  };

  return `${prompt}, ${stylePrompts[style] || stylePrompts.realistic}`;
}

// Alternative: Replicate API (Faster, Free tier available)
export const generateImageReplicate = async (prompt) => {
  try {
    const response = await axios.post(
      'https://api.replicate.com/v1/predictions',
      {
        version: 'db21e45d3f7023abc9e53f6f7975755c6010da47944c3d5ccd26aeba09523b93',
        input: { prompt }
      },
      {
        headers: {
          'Authorization': `Token ${process.env.REPLICATE_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Poll for result
    let prediction = response.data;
    while (prediction.status === 'processing') {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const result = await axios.get(prediction.urls.get, {
        headers: { 'Authorization': `Token ${process.env.REPLICATE_API_KEY}` }
      });
      prediction = result.data;
    }

    if (prediction.output && prediction.output.length > 0) {
      return prediction.output[0];
    }
    throw new Error('No image generated');
  } catch (error) {
    console.error('Replicate API error:', error.message);
    throw new Error('Failed to generate image with Replicate');
  }
};

// Default: Use Hugging Face (Most Reliable Free Option)
export default generateImageHuggingFace;
