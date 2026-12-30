import React, { useState, useRef } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Download, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import Barcode from 'react-barcode';

export function BarcodeGenerator() {
  const tool = tools.find(t => t.id === 'barcode-generator')!;
  
  const [data, setData] = useState('123456789012');
  const [format, setFormat] = useState('CODE128');
  
  const [isGenerated, setIsGenerated] = useState(false);
  const [barcodeValue, setBarcodeValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const barcodeRef = useRef<SVGSVGElement>(null);

  const validateBarcode = (val: string, fmt: string) => {
    if (!val) return "Barcode data is required.";
    if (fmt === 'UPC' && !/^\d{11,12}$/.test(val)) return "UPC-A must be 11 or 12 numeric digits.";
    if (fmt === 'EAN13' && !/^\d{12,13}$/.test(val)) return "EAN-13 must be 12 or 13 numeric digits.";
    if (fmt === 'EAN8' && !/^\d{7,8}$/.test(val)) return "EAN-8 must be 7 or 8 numeric digits.";
    return null;
  };

  const handleGenerate = () => {
    const err = validateBarcode(data, format);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setBarcodeValue(data);
    setIsGenerated(true);
  };

  const handleClear = () => {
    setIsGenerated(false);
    setBarcodeValue('');
    setData('');
    setError(null);
  };

  const downloadBarcode = (type: 'svg' | 'png') => {
    if (!barcodeRef.current) return;
    const svg = barcodeRef.current;
    const svgData = new XMLSerializer().serializeToString(svg);
    
    if (type === 'svg') {
      const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'utility-ai-barcode.svg';
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width + 40; // Add padding
        canvas.height = img.height + 40;
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 20, 20); // Draw with offset
          const a = document.createElement('a');
          a.download = 'utility-ai-barcode.png';
          a.href = canvas.toDataURL('image/png');
          a.click();
        }
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT SECTION */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Barcode Data <span className="text-destructive">*</span></label>
              <Input 
                value={data} 
                onChange={e => { setData(e.target.value); setError(null); }} 
                placeholder="Enter data for barcode..." 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Barcode Type</label>
              <select 
                value={format} 
                onChange={e => { setFormat(e.target.value); setError(null); }}
                className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="CODE128">Code 128 (Most common, supports all ASCII)</option>
                <option value="CODE39">Code 39 (Alphanumeric)</option>
                <option value="EAN13">EAN-13 (Retail standard, 13 digits)</option>
                <option value="EAN8">EAN-8 (Retail small, 8 digits)</option>
                <option value="UPC">UPC-A (US Retail, 12 digits)</option>
                <option value="ITF14">ITF-14 (Packaging)</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md flex items-center">
              <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
              {error}
            </div>
          )}

          <Button size="lg" onClick={handleGenerate} className="w-full">
            Generate Barcode
          </Button>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full">
          {!isGenerated && (
            <div className="h-full min-h-[350px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <p>Your barcode will appear here.</p>
            </div>
          )}
          
          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isGenerated ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-6 bg-muted/30 rounded-xl border border-border space-y-6">
              <div className="flex items-center justify-between text-green-600 dark:text-green-500 font-medium text-sm">
                <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2" /> Generation complete</span>
              </div>
              
              <div className="flex justify-center bg-white p-6 rounded-xl border border-border mx-auto max-w-full overflow-x-auto">
                {/* Need to wrap in div for ref to work with react-barcode if ref is not supported natively, but react-barcode renders SVG so we capture the first child of this container if needed. */}
                <div ref={(el) => {
                  if (el && el.firstChild) {
                    (barcodeRef as any).current = el.firstChild;
                  }
                }}>
                  <Barcode value={barcodeValue} format={format as any} width={2} height={100} />
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Button size="sm" onClick={() => downloadBarcode('png')}>
                  <Download className="w-4 h-4 mr-2" /> Download PNG
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => downloadBarcode('svg')}>
                    <Download className="w-4 h-4 mr-2" /> SVG
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleClear}>
                    <Trash2 className="w-4 h-4 mr-2" /> Clear
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </ToolPageLayout>
  );
}
