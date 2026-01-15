import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GOOGLE_AI_API_KEY;

if (!apiKey) {
  console.warn('Google AI API key not found. Set VITE_GOOGLE_AI_API_KEY in your .env file.');
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function generateImage(prompt) {
  const model = genAI.getGenerativeModel({ model: 'imagen-3.0-generate-002' });

  const result = await model.generateImages({
    prompt,
    config: {
      numberOfImages: 1,
    },
  });

  if (result.images && result.images.length > 0) {
    const imageData = result.images[0];
    return `data:image/png;base64,${imageData.imageBytes}`;
  }

  throw new Error('No image generated');
}

export { genAI };
