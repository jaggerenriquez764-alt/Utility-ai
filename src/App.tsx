/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { AllTools } from './pages/AllTools';
import { Categories } from './pages/Categories';
import { Recent } from './pages/Recent';
import { Favorites } from './pages/Favorites';
import { Settings } from './pages/Settings';
import { ToolPlaceholder } from './pages/ToolPlaceholder';
import { NotFound } from './pages/NotFound';
import { ErrorBoundary } from './components/ErrorBoundary';

// Phase 2 Tools
import { EmailWriter } from './pages/tools/EmailWriter';
import { Translator } from './pages/tools/Translator';
import { Summarizer } from './pages/tools/Summarizer';
import { QrGenerator } from './pages/tools/QrGenerator';
import { BarcodeGenerator } from './pages/tools/BarcodeGenerator';

// Phase 3 Tools
import { PdfGenerator } from './pages/tools/PdfGenerator';
import { ImageConverter } from './pages/tools/ImageConverter';
import { FileConverter } from './pages/tools/FileConverter';

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="tools" element={<AllTools />} />
          
          {/* Real Tools */}
          <Route path="tools/email-writer" element={<EmailWriter />} />
          <Route path="tools/translator" element={<Translator />} />
          <Route path="tools/summarizer" element={<Summarizer />} />
          <Route path="tools/qr-generator" element={<QrGenerator />} />
          <Route path="tools/barcode-generator" element={<BarcodeGenerator />} />
          <Route path="tools/output-to-pdf" element={<PdfGenerator toolId="output-to-pdf" />} />
          <Route path="tools/text-to-pdf" element={<PdfGenerator toolId="text-to-pdf" />} />
          <Route path="tools/image-converter" element={<ImageConverter />} />
          <Route path="tools/file-converter" element={<FileConverter />} />
          
          {/* Fallback for Phase 3/4 tools */}
          <Route path="tools/:id" element={<ToolPlaceholder />} />
          
          <Route path="categories" element={<Categories />} />
          <Route path="recent" element={<Recent />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="settings" element={<Settings />} />
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
    </ErrorBoundary>
  );
}


