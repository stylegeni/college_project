
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

export interface StyleAnalysis {
  faceShape: string;
  styleScore: number;
  stylingTip: string;
  decisionAdvice: string;
  metrics: {
    proportion: number;
    alignment: number;
    harmony: number;
  };
  recommendedIds: string[];
  genderMismatch: boolean;
  genderMismatchMessage: string;
}

export interface TryOnOutput {
  generatedImage: string;
  analysis: StyleAnalysis;
}

const urlToBase64 = async (url: string): Promise<string> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      resolve(base64.split(',')[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

interface ResizedImage {
  data: string;
  width: number;
  height: number;
}

const resizeImage = async (base64Str: string, maxWidth = 1024): Promise<ResizedImage> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64Str.startsWith('data:') ? base64Str : `data:image/jpeg;base64,${base64Str}`;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      if (width > height) {
        if (width > maxWidth) {
          height *= maxWidth / width;
          width = maxWidth;
        }
      } else {
        if (height > maxWidth) {
          width *= maxWidth / height;
          height = maxWidth;
        }
      }
      width = Math.round(width);
      height = Math.round(height);
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, width, height);
      resolve({
        data: canvas.toDataURL('image/jpeg', 0.85).split(',')[1],
        width,
        height
      });
    };
  });
};

export const performGenerativeTryOn = async (userImageBase64: string, product: Product, isUploadedPhoto: boolean = false): Promise<TryOnOutput> => {
  const ai = new GoogleGenAI({ 
    apiKey: 'frontend-proxy-key', 
    httpOptions: { 
      baseUrl: window.location.origin + '/api-proxy'
    } 
  });
  
  const cleanedUserImg = userImageBase64.replace(/^data:image\/\w+;base64,/i, '');
  const userImgMaxSize = isUploadedPhoto ? 1280 : 1024;
  const userImg = await resizeImage(cleanedUserImg, userImgMaxSize);
  
  const productImgBase64 = await urlToBase64(product.imageUrl);
  const productImg = await resizeImage(productImgBase64, 512);

  const categoryName = product.category.toLowerCase();

  const prompt = `You are a virtual fashion try-on assistant.

IMAGE 1 is a photo of a person.
IMAGE 2 is a "${product.name}" (${categoryName}).

Generate ONE realistic image showing the person from IMAGE 1 wearing the ${categoryName} from IMAGE 2.
Keep the person's original pose, background, and lighting.
Match the color and design of the item exactly.

Also provide a brief JSON analysis:
{
  "FaceShape": "detected shape",
  "MatchScore": 85,
  "StylingTip": "one line tip",
  "DecisionAdvice": "two line verdict",
  "Metrics": { "proportion": 85, "alignment": 85, "harmony": 85 },
  "RecommendedIds": []
}`;

  // Models that support image generation (in priority order):
  // 1. gemini-2.5-flash-image (fast, efficient - original working model)
  // 2. gemini-3.1-flash-image-preview (newer, recommended by Google)
  const MODELS_TO_TRY = ['gemini-2.5-flash-image', 'gemini-3.1-flash-image-preview'];
  const MAX_RETRIES_PER_MODEL = 3;
  let lastErrorMessage = '';

  for (const modelName of MODELS_TO_TRY) {
    console.log(`Trying model: ${modelName}`);
    
    for (let attempt = 0; attempt < MAX_RETRIES_PER_MODEL; attempt++) {
      try {
        if (attempt > 0) {
          console.log(`  Retry ${attempt}/${MAX_RETRIES_PER_MODEL} for ${modelName}...`);
          await new Promise(resolve => setTimeout(resolve, 2000 + attempt * 1500));
        }

        // Use the contents format from official Google docs
        // responseModalities is REQUIRED for models to return images
        const response = await ai.models.generateContent({
          model: modelName,
          contents: [
            {
              role: 'user',
              parts: [
                { inlineData: { mimeType: 'image/jpeg', data: userImg.data } },
                { inlineData: { mimeType: 'image/jpeg', data: productImg.data } },
                { text: prompt }
              ]
            }
          ],
          config: {
            responseModalities: ['TEXT', 'IMAGE'],
          },
        });

        console.log(`[${modelName}] Response received, candidates:`, response.candidates?.length);

        let generatedImage = '';
        let textOutput = '';
        const parts = response.candidates?.[0]?.content?.parts || [];
        
        if (parts.length === 0) {
          const finishReason = response.candidates?.[0]?.finishReason;
          console.warn(`[${modelName}] No parts in response. finishReason: ${finishReason}`);
          throw new Error(`EMPTY_RESPONSE: No content parts returned (finishReason: ${finishReason})`);
        }

        for (const part of parts) {
          if (part.inlineData) {
            generatedImage = `data:image/png;base64,${part.inlineData.data}`;
          } else if (part.text) {
            textOutput += part.text;
          }
        }

        const analysis: StyleAnalysis = {
          faceShape: "Oval",
          styleScore: 85,
          stylingTip: "Great choice!",
          decisionAdvice: "This item suits your look well.",
          metrics: { proportion: 80, alignment: 90, harmony: 85 },
          recommendedIds: [],
          genderMismatch: false,
          genderMismatchMessage: ""
        };

        try {
          const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            analysis.genderMismatch = parsed.GenderMismatch === true;
            analysis.genderMismatchMessage = parsed.GenderMismatchMessage || "";
            analysis.faceShape = parsed.FaceShape || "Oval";
            analysis.styleScore = parsed.MatchScore || 85;
            analysis.stylingTip = parsed.StylingTip || "Perfectly balanced.";
            analysis.decisionAdvice = parsed.DecisionAdvice || "This item complements your look well.";
            analysis.metrics = parsed.Metrics || { proportion: 80, alignment: 80, harmony: 80 };
            analysis.recommendedIds = parsed.RecommendedIds || [];
          }
        } catch (e) {
          console.warn("JSON parse warning (non-critical):", e);
        }

        if (analysis.genderMismatch) {
          return { generatedImage: '', analysis };
        }

        if (!generatedImage) {
          const finishReason = response.candidates?.[0]?.finishReason;
          console.warn(`No image returned. finishReason: ${finishReason}, textOutput: ${textOutput.substring(0, 300)}`);
          if (finishReason === 'SAFETY' || finishReason === 'RECITATION') {
            throw new Error("SAFETY_FILTER");
          }
          throw new Error("EMPTY_IMAGE: Model returned text but no image");
        }

        console.log(`Success with model ${modelName} on attempt ${attempt + 1}`);
        return { generatedImage, analysis };

      } catch (error: any) {
        const msg = (error.message || '').toLowerCase();
        lastErrorMessage = error.message || 'Unknown error';
        console.error(`[${modelName}] Attempt ${attempt + 1} failed:`, error.message);

        // API key / authentication errors - fail fast, no point retrying
        if (msg.includes('api key') || msg.includes('unauthorized') || msg.includes('403') || msg.includes('401') || msg.includes('api_key_invalid')) {
          throw new Error("API key error. Please check your Gemini API key configuration.");
        }

        // If it's a model-level error (not found, unsupported), skip to next model
        const isModelError = msg.includes('not found') || 
                             msg.includes('not supported') ||
                             msg.includes('permission');
        if (isModelError) {
          console.warn(`Model ${modelName} not available, trying next model...`);
          break; // break inner loop, try next model
        }

        // Safety filter - don't retry, throw immediately
        if (msg.includes('safety_filter') || msg.includes('safety') || msg.includes('blocked')) {
          throw new Error("The image could not be generated due to content safety guidelines. Please try a different photo with better lighting or a neutral background.");
        }

        // Rate limit errors
        if (msg.includes('rate limit') || msg.includes('quota') || msg.includes('resource exhausted') || msg.includes('429')) {
          if (attempt < MAX_RETRIES_PER_MODEL - 1) {
            console.warn(`Rate limited, waiting longer before retry...`);
            await new Promise(resolve => setTimeout(resolve, 5000 + attempt * 3000));
            continue;
          }
          throw new Error("API rate limit reached. Please wait a moment and try again.");
        }

        // Retryable errors
        const isRetryable = msg.includes('empty_image') ||
                            msg.includes('empty_response') ||
                            msg.includes('internal') ||
                            msg.includes('overloaded') ||
                            msg.includes('unavailable') ||
                            msg.includes('500') ||
                            msg.includes('503');

        if (isRetryable && attempt < MAX_RETRIES_PER_MODEL - 1) {
          continue; // retry same model
        }

        // Last attempt for this model failed, try next model
        if (attempt === MAX_RETRIES_PER_MODEL - 1) {
          console.warn(`All ${MAX_RETRIES_PER_MODEL} attempts exhausted for ${modelName}`);
          break; // try next model
        }

        // Unknown error on non-last attempt
        continue;
      }
    }
  }

  // All models and retries exhausted - include actual error details
  throw new Error(`Try-on generation failed after all attempts. Last error: ${lastErrorMessage}. Please try again with a clear, front-facing photo.`);
};
