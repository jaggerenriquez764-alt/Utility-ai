import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { FileDown, Settings2, Download, Eye, RefreshCw, CheckCircle2 } from 'lucide-react';
import { exportAsPdf, generatePdfBlob, PdfOptions } from '../../services/export';

export function PdfGenerator({ toolId }: { toolId: string }) {
  const tool = tools.find(t => t.id === toolId)!;
  const location = useLocation();
  
  const [content, setContent] = useState('');
  
  // Settings
  const [filename, setFilename] = useState('document');
  const [pageSize, setPageSize] = useState<'a4'|'letter'>('a4');
  const [orientation, setOrientation] = useState<'portrait'|'landscape'>('portrait');
  const [align, setAlign] = useState<'left'|'center'|'right'>('left');
  const [fontSize, setFontSize] = useState<number>(12);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Initialize from navigation state if available (e.g. from AI tool export)
  useEffect(() => {
    if (location.state && location.state.content) {
      setContent(location.state.content);
      if (location.state.filename) {
        setFilename(location.state.filename.replace(/\.[^/.]+$/, ""));
      }
    }
  }, [location.state]);

  const handleGeneratePreview = async () => {
    if (!content.trim()) return;
    setIsProcessing(true);
    
    try {
      const options: PdfOptions = { pageSize, orientation, align, fontSize };
      const blob = await generatePdfBlob(content, options);
      const url = URL.createObjectURL(blob);
      setPreviewUrl(url);
    } catch (err) {
      console.error("PDF Preview Error", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = async () => {
    if (!content.trim()) return;
    setIsProcessing(true);
    try {
      const options: PdfOptions = { filename: filename || 'document', pageSize, orientation, align, fontSize };
      await exportAsPdf(content, options);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setContent('');
    setPreviewUrl(null);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT SECTION */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Document Content <span className="text-destructive">*</span></label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full min-h-[250px] p-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              placeholder="Paste or type text to convert to PDF..."
            />
          </div>

          <div className="p-4 bg-muted/30 rounded-xl border border-border space-y-4">
            <div className="flex items-center text-sm font-semibold mb-2">
              <Settings2 className="w-4 h-4 mr-2" /> PDF Settings
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-medium">Filename</label>
              <Input 
                value={filename} 
                onChange={e => setFilename(e.target.value)} 
                placeholder="document" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium">Page Size</label>
                <select 
                  value={pageSize}
                  onChange={e => setPageSize(e.target.value as any)}
                  className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  <option value="a4">A4</option>
                  <option value="letter">Letter</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Orientation</label>
                <select 
                  value={orientation}
                  onChange={e => setOrientation(e.target.value as any)}
                  className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Alignment</label>
                <select 
                  value={align}
                  onChange={e => setAlign(e.target.value as any)}
                  className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">Font Size ({fontSize}pt)</label>
                <input 
                  type="range" min="8" max="48" value={fontSize} 
                  onChange={e => setFontSize(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleGeneratePreview} 
              disabled={isProcessing || !content.trim()}
              className="flex-1"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview PDF
            </Button>
            <Button 
              size="lg" 
              onClick={handleDownload} 
              disabled={isProcessing || !content.trim()}
              className="flex-1"
            >
              <FileDown className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground text-center">
            Processed locally in your browser. No data is sent to a server.
          </div>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full flex flex-col">
          {!previewUrl && (
            <div className="flex-1 min-h-[400px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <FileDown className="w-8 h-8 mb-4 opacity-50" />
              <p>Generate a preview to see your document here.</p>
            </div>
          )}
          
          {previewUrl && (
             <div className="flex-1 flex flex-col min-h-[500px] border border-border rounded-xl overflow-hidden bg-muted/30 relative">
               <div className="p-3 bg-background border-b border-border flex justify-between items-center">
                 <div className="text-sm font-medium flex items-center text-green-600 dark:text-green-500">
                   <CheckCircle2 className="w-4 h-4 mr-2" />
                   Preview Ready
                 </div>
                 <div className="flex gap-2">
                   <Button variant="outline" size="sm" onClick={handleClear}>
                     <RefreshCw className="w-4 h-4 mr-2" /> Reset
                   </Button>
                 </div>
               </div>
               <iframe 
                 src={previewUrl} 
                 className="w-full flex-1 bg-white" 
                 title="PDF Preview"
               />
             </div>
          )}
        </div>

      </div>
    </ToolPageLayout>
  );
}
