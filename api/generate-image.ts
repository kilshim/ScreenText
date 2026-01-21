import { GoogleGenAI } from "@google/genai";
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Vercel Serverless Function Config
export const config = {
  maxDuration: 60, // Extend timeout for image generation
  runtime: 'nodejs', // Enforce Node.js runtime (no Edge)
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Security: Extract API Key from Environment Variable
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Server configuration error: API Key missing' });
  }

  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    // Mask API Key in logs (basic security practice)
    console.log(`[Image Gen] Request received. Prompt: "${prompt.substring(0, 50)}..."`);

    // Initialize Google GenAI
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Using gemini-2.5-flash-image for efficient image generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
         // Specific config for image generation if needed
      }
    });

    let base64Image = null;

    // Parse Response to find Image Part
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Image = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!base64Image) {
        console.error("No image data found in response");
        return res.status(500).json({ error: 'Failed to generate image: No image data returned.' });
    }

    // Success
    return res.status(200).json({ image: base64Image });

  } catch (error: any) {
    console.error("Google API Error:", error.message);
    // Return a generic error to client, hide internal stack
    return res.status(500).json({ 
        error: error.message || 'Internal Server Error during image generation' 
    });
  }
}