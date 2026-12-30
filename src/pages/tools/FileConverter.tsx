import React, { useState, useRef, useEffect } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { Upload, RefreshCw, Download, ArrowRight, FileType, Trash2, CheckCircle2 } from 'lucide-react';
import { getAvailableConverters, convertFile, ConverterOption } from '../../services/file-converter';
import { formatFileSize } from '../../services/image-converter';
import { downloadBlob, sanitizeFilename } from '../../services/export';

export function FileConverter() {
  const tool = tools.find(t => t.id === 'file-converter')!;
  
  const [file, setFile] = useState<File | null>(null);
  const [availableOpts, setAvailableOpts] = useState<ConverterOption[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<string>('');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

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
    
    const opts = getAvailableConverters(selectedFile);
    
    if (opts.length === 0) {
      setError(`No converters available for this file type (${selectedFile.type || selectedFile.name}).`);
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setAvailableOpts(opts);
    setSelectedOpt(opts[0].id);
  };

  const handleClear = () => {
    setFile(null);
    setAvailableOpts([]);
    setSelectedOpt('');
    setResultBlob(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleConvert = async () => {
    if (!file || !selectedOpt) return;
    setIsProcessing(true);
    setError(null);
    
    try {
      const blob = await convertFile(file, selectedOpt);
      setResultBlob(blob);
    } catch (err: any) {
      setError(err.message || 'Conversion failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultBlob || !file || !selectedOpt) return;
    const opt = availableOpts.find(o => o.id === selectedOpt);
    if (!opt) return;

    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const ext = '.' + opt.targetType;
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
              <h3 className="text-lg font-medium mb-1">Upload File</h3>
              <p className="text-sm text-muted-foreground mb-4">Drag and drop or click to browse</p>
              <p className="text-xs text-muted-foreground">Auto-detects format and suggests conversions</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="border border-border rounded-xl p-4 bg-muted/20 relative flex gap-4 items-center">
              <div className="w-16 h-16 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <FileType className="w-8 h-8" />
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="font-medium truncate" title={file.name}>{file.name}</h4>
                <div className="text-sm text-muted-foreground mt-1 space-y-1 flex gap-3">
                  <span>{formatFileSize(file.size)}</span>
                  <span className="uppercase">{file.name.split('.').pop()}</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClear} className="text-muted-foreground hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          )}

          {availableOpts.length > 0 && (
            <div className="p-4 bg-muted/30 rounded-xl border border-border space-y-4">
              <label className="text-sm font-medium">Convert To</label>
              <div className="grid grid-cols-2 gap-2">
                {availableOpts.map(opt => (
                  <Button
                    key={opt.id}
                    variant={selectedOpt === opt.id ? 'default' : 'outline'}
                    className="justify-start"
                    onClick={() => setSelectedOpt(opt.id)}
                  >
                    {opt.category}: {opt.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
              {error}
            </div>
          )}

          <Button 
            size="lg" 
            onClick={handleConvert} 
            disabled={!file || !selectedOpt || isProcessing}
            className="w-full"
          >
            {isProcessing ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <ArrowRight className="w-4 h-4 mr-2" />
            )}
            {isProcessing ? 'Converting...' : 'Convert File'}
          </Button>
          
          <div className="text-xs text-muted-foreground text-center">
            Processed locally in your browser. No data is sent to a server.
          </div>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full flex flex-col">
          {!resultBlob ? (
            <div className="flex-1 min-h-[300px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <FileType className="w-8 h-8 mb-4 opacity-50" />
              <p>Converted file will appear here.</p>
            </div>
          ) : (
             <div className="flex-1 flex flex-col min-h-[300px] border border-border rounded-xl overflow-hidden bg-muted/30 p-8 items-center justify-center text-center">
               <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-500 flex items-center justify-center mb-4">
                 <CheckCircle2 className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-medium mb-2">Conversion Complete</h3>
               <p className="text-muted-foreground mb-6">
                 {formatFileSize(resultBlob.size)} • {availableOpts.find(o => o.id === selectedOpt)?.targetType.toUpperCase()}
               </p>
               
               <div className="flex gap-4">
                 <Button onClick={handleDownload} size="lg">
                   <Download className="w-4 h-4 mr-2" /> Download File
                 </Button>
                 <Button variant="outline" size="lg" onClick={handleClear}>
                   Convert Another
                 </Button>
               </div>
             </div>
          )}
        </div>

      </div>
    </ToolPageLayout>
  );
}
