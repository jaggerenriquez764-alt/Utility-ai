import { Handler } from '@netlify/functions';
import { generateContent } from '../../../src/lib/ai-helpers';

export const handler: Handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { toolId, prompt, options } = body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'AI service is not configured yet. Please configure GEMINI_API_KEY in your environment.' }),
      };
    }

    if (!toolId || (!prompt && !options)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required parameters.' }),
      };
    }

    const response = await generateContent(toolId, prompt, options || {}, apiKey);

    return {
      statusCode: 200,
      body: JSON.stringify(response),
    };
  } catch (err: any) {
    console.error("Generate AI Error (Netlify Function):", err);

    const errorMessage = err.message || '';

    if (errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')) {
      return {
        statusCode: 429,
        body: JSON.stringify({ error: 'The AI service quota has been reached. Please try again later or check your Gemini API plan.' }),
      };
    }
    
    if (errorMessage.includes('401') || errorMessage.includes('403') || errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('UNAUTHENTICATED')) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'The AI service is not authorized. Please check the Gemini API configuration.' }),
      };
    }
    
    if (errorMessage.includes('404') || errorMessage.includes('NOT_FOUND')) {
      return {
        statusCode: 404,
        body: JSON.stringify({ error: 'The configured AI model is unavailable. Please check the model configuration.' }),
      };
    }

    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'The AI service is temporarily unavailable. Please try again.' }),
    };
  }
};
