# Utility AI — Smart Tools. One Place.

A professional collection of AI, PDF, file, image, and generator tools. Built for speed, security, and ease of use.

## Features

- **AI Tools**: Email Writer, Translator, Text Summarizer (Powered by Gemini)
- **Generators**: QR Code Generator, Barcode Generator
- **PDF & Document**: Output to PDF, Text to PDF, TXT/DOCX Export
- **File & Image Tools**: Image Converter (JPG, PNG, WebP), File Converter (MIME auto-detection)
- **UX**: Search, Favorites, Recently Used, Light/Dark/System themes, Fully Responsive.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add environment variables:
   Create a `.env` file in the root directory and add your configuration:
   ```env
   GEMINI_API_KEY=your_api_key_here
   GEMINI_TEXT_MODEL=gemini-2.5-flash
   ```
   - **`GEMINI_API_KEY`**: (Required) Your Google Gemini API Key. Never put this in frontend code!
   - **`GEMINI_TEXT_MODEL`**: (Optional) Controls the text-generation model used by the AI tools. Defaults to `gemini-2.5-flash`.

3. Start the development server:
   ```bash
   npm run dev
   ```

## Netlify Deployment

This project is configured and ready for Netlify deployment.

1. **Connect to Netlify**: Connect your GitHub repository to Netlify.
2. **Build Settings**:
   - **Base directory**: (Leave empty)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions` (auto-detected via `netlify.toml`)
3. **Environment Variables**:
   In your Netlify site settings (Site Settings > Environment variables), add:
   - `GEMINI_API_KEY`: (Required) Your Google Gemini API Key. Never put this in frontend code!
   - `GEMINI_TEXT_MODEL`: (Optional) Controls the text-generation model used by the AI tools. Defaults to `gemini-2.5-flash`.
4. **Deploy**: Trigger a manual deploy or push to your main branch.
5. **Verify**: Test your public routes and tool functionality.
