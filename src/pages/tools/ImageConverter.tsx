import React, { useState, useRef, useEffect } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { Image as ImageIcon, Upload, RefreshCw, Download, ArrowRight, Settings2, Trash2 } from 'lucide-react';
import { convertImage, formatFileSize, ImageConversionOptions } from '../../services/image-converter';
import { downloadBlob, sanitizeFilename } from '../../services/export';

const SUPPORTED_FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/jfif', 'image/pjpeg'];
const OUTPUT_FORMATS = [
  { value: 'image/jpeg', label: 'JPG' },
  { value: 'image/png', label: 'PNG' }
];

export function ImageConverter() {
  const tool = tools.find(t => t.id === 'image-converter')!;
  
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imgDims, setImgDims] = useState<{width: number; height: number} | null>(null);
  
  // Settings
  const [outFormat, setOutFormat] = useState<'image/jpeg'|'image/png'>('image/jpeg');
  const [quality, setQuality] = useState<number>(0.8);
  const [bgColor, setBgColor] = useState<string>('#FFFFFF');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultDims, setResultDims] = useState<{width: number; height: number} | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [previewUrl, resultUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    setError(null);
    setResultBlob(null);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl(null);
    
    // Check if it's an image we support decoding
    if (!SUPPORTED_FORMATS.includes(selectedFile.type) && !selectedFile.name.toLowerCase().endsWith('.jfif')) {
      setError(`Unsupported file type: ${selectedFile.type || selectedFile.name}`);
      return;
    }

    setFile(selectedFile);
    const url = URL.createObjectURL(selectedFile);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(url);

    const img = new Image();
    img.onload = () => {
      setImgDims({ width: img.width, height: img.height });
    };
    img.src = url;
  };

  const handleClear = () => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setImgDims(null);
    
    setResultBlob(null);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl(null);
    setResultDims(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleConvert = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    
    try {
      const options: ImageConversionOptions = {
        format: outFormat,
        quality: quality,
        backgroundColor: bgColor
      };
      
      const { blob, width, height } = await convertImage(file, options);
      
      setResultBlob(blob);
      setResultDims({ width, height });
      
      const rUrl = URL.createObjectURL(blob);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultUrl(rUrl);
    } catch (err: any) {
      setError(err.message || 'Conversion failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultBlob || !file) return;
    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const ext = outFormat === 'image/jpeg' ? '.jpg' : '.png';
    downloadBlob(resultBlob, sanitizeFilename(baseName) + ext);
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT SECTION */}
        <div className="space-y-6">
          {!file ? (
            <div 
              className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:bg-muted/30 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={handleDrop}
            >
              <Upload className="w-10 h-10 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-1">Upload Image</h3>
              <p className="text-sm text-muted-foreground mb-4">Drag and drop or click to browse</p>
              <p className="text-xs text-muted-foreground">Supports JPG, PNG, WebP, JFIF</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/jpeg,image/png,image/webp,image/jfif,.jfif"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="border border-border rounded-xl p-4 bg-muted/20 relative flex gap-4">
              <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-white border border-border flex items-center justify-center">
                {previewUrl && <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain" />}
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="font-medium truncate" title={file.name}>{file.name}</h4>
                <div className="text-sm text-muted-foreground mt-1 space-y-1">
                  <p>Size: {formatFileSize(file.size)}</p>
                  <p>Type: {file.type || 'Unknown'}</p>
                  {imgDims && <p>Dimensions: {imgDims.width} × {imgDims.height}</p>}
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClear} className="absolute top-2 right-2 text-muted-foreground hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          )}

          <div className="p-4 bg-muted/30 rounded-xl border border-border space-y-4">
            <div className="flex items-center text-sm font-semibold mb-2">
              <Settings2 className="w-4 h-4 mr-2" /> Output Settings
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-medium">Output Format</label>
              <select 
                value={outFormat}
                onChange={e => setOutFormat(e.target.value as any)}
                className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              >
                {OUTPUT_FORMATS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
              </select>
            </div>
            
            {outFormat === 'image/jpeg' && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Quality ({Math.round(quality * 100)}%)</label>
                  <input 
                    type="range" min="0.1" max="1" step="0.1" value={quality} 
                    onChange={e => setQuality(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium">Background Color (for transparency fallback)</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={bgColor} 
                      onChange={e => setBgColor(e.target.value)}
                      className="w-10 h-10 rounded border border-border cursor-pointer p-0 shrink-0"
                    />
                    <select 
                      value={bgColor}
                      onChange={e => setBgColor(e.target.value)}
                      className="flex-1 h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                    >
                      <option value="#FFFFFF">White</option>
                      <option value="#000000">Black</option>
                      <option value={bgColor}>Custom</option>
                    </select>
                  </div>
                </div>
              </>
            )}
          </div>

          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
              {error}
            </div>
          )}

          <Button 
            size="lg" 
            onClick={handleConvert} 
            disabled={!file || isProcessing}
            className="w-full"
          >
            {isProcessing ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <ArrowRight className="w-4 h-4 mr-2" />
            )}
            {isProcessing ? 'Converting...' : 'Convert Image'}
          </Button>
          
          <div className="text-xs text-muted-foreground text-center">
            Processed locally in your browser. No data is sent to a server.
          </div>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full flex flex-col">
          {!resultUrl ? (
            <div className="flex-1 min-h-[400px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <ImageIcon className="w-8 h-8 mb-4 opacity-50" />
              <p>Converted image will appear here.</p>
            </div>
          ) : (
             <div className="flex-1 flex flex-col min-h-[400px] border border-border rounded-xl overflow-hidden bg-muted/30">
               <div className="p-4 bg-background border-b border-border flex justify-between items-center flex-wrap gap-2">
                 <div>
                   <div className="font-medium">Conversion Complete</div>
                   <div className="text-xs text-muted-foreground flex gap-3 mt-1">
                     <span>{formatFileSize(resultBlob?.size || 0)}</span>
                     {resultDims && <span>{resultDims.width} × {resultDims.height}</span>}
                     <span className="uppercase">{outFormat.split('/')[1]}</span>
                   </div>
                 </div>
                 <Button onClick={handleDownload} size="sm">
                   <Download className="w-4 h-4 mr-2" /> Download
                 </Button>
               </div>
               <div className="flex-1 p-6 flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxyZWN0IHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2U1ZTVlNSIvPgo8cmVjdCB4PSIxMCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2U1ZTVlNSIvPgo8L3N2Zz4=')]">
                 <img src={resultUrl} alt="Converted" className="max-w-full max-h-full object-contain drop-shadow-md" />
               </div>
             </div>
          )}
        </div>

      </div>
    </ToolPageLayout>
  );
}
