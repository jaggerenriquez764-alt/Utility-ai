import { GoogleGenAI } from '@google/genai';

/**
 * Shared AI prompt logic for consistency between Express and Netlify functions.
 */
export async function generateContent(toolId: string, prompt: string, options: any, apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  const modelName = process.env.GEMINI_TEXT_MODEL || 'gemini-2.5-flash';

  let finalPrompt = '';

  switch (toolId) {
    case 'ai-email-writer':
      finalPrompt = `Write a ${options.length || 'medium'} email to a ${options.recipient || 'person'} about: "${prompt}". 
Tone: ${options.tone || 'professional'}. 
Additional instructions: "${options.extra || 'None'}". 
Only return the generated email text with the subject on the first line formatted as "Subject: [Your Subject]".`;
      break;
    
    case 'ai-translator':
      finalPrompt = `Translate the following text from ${options.sourceLang || 'Auto Detect'} to ${options.targetLang || 'English'}.
Preserve meaning, names, and important formatting.
Only return the translation:\n\n${prompt}`;
      break;

    case 'ai-text-summarizer':
      finalPrompt = `Summarize the following text. 
Length: ${options.length || 'medium'}. 
Style: ${options.style || 'paragraph'}. 
Only return the summary without conversational filler:\n\n${prompt}`;
      break;

    default:
      throw new Error(`Unknown tool ID: ${toolId}`);
  }

  const response = await ai.models.generateContent({
    model: modelName,
    contents: finalPrompt
  });

  return { result: response.text };
}
