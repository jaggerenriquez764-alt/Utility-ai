import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { generateContent } from './src/lib/ai-helpers';
import dotenv from 'dotenv';
import http from 'http';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const server = http.createServer(app);

  app.use(express.json({ limit: '10mb' }));

  // API Route
  app.post('/api/generate-ai', async (req, res) => {
    try {
      const { toolId, prompt, options } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(401).json({ error: 'AI service is not configured yet. Please configure GEMINI_API_KEY in your environment.' });
      }

      if (!toolId || (!prompt && !options)) {
        return res.status(400).json({ error: 'Missing required parameters.' });
      }

      const response = await generateContent(toolId, prompt, options || {}, apiKey);
      res.json(response);

    } catch (err: any) {
      console.error("Generate AI Error:", err);
      
      const errorMessage = err.message || '';
      
      if (errorMessage.includes('429') || errorMessage.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({ error: 'The AI service quota has been reached. Please try again later or check your Gemini API plan.' });
      }
      
      if (errorMessage.includes('401') || errorMessage.includes('403') || errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('UNAUTHENTICATED')) {
        return res.status(401).json({ error: 'The AI service is not authorized. Please check the Gemini API configuration.' });
      }
      
      if (errorMessage.includes('404') || errorMessage.includes('NOT_FOUND')) {
        return res.status(404).json({ error: 'The configured AI model is unavailable. Please check the model configuration.' });
      }
      
      res.status(500).json({ error: 'The AI service is temporarily unavailable. Please try again.' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: { server } 
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0' as any, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
