import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Download, RefreshCw, Trash2, CheckCircle2, FileText, FileDown } from 'lucide-react';
import { Button } from './ui/Button';
import { exportAsTxt, exportAsDocx, sanitizeFilename } from '../services/export';

interface ToolOutputProps {
  result: string | null;
  isProcessing: boolean;
  onClear: () => void;
  onRegenerate: () => void;
  title?: string;
  editable?: boolean;
  onChange?: (val: string) => void;
  downloadFilename?: string;
}

export function ToolOutput({
  result,
  isProcessing,
  onClear,
  onRegenerate,
  title = "Result",
  editable = false,
  onChange,
  downloadFilename = "utility-ai-result"
}: ToolOutputProps) {
  const [copied, setCopied] = React.useState(false);
  const navigate = useNavigate();

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportPdf = () => {
    if (!result) return;
    navigate('/tools/output-to-pdf', { state: { content: result, filename: downloadFilename } });
  };

  const handleExportTxt = () => {
    if (!result) return;
    exportAsTxt(result, downloadFilename);
  };

  const handleExportDocx = async () => {
    if (!result) return;
    await exportAsDocx(result, downloadFilename);
  };

  return (
    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${result || isProcessing ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
      <div className="p-6 bg-muted/30 rounded-xl border border-border space-y-4">
        {isProcessing ? (
          <div className="flex flex-col items-center justify-center min-h-[150px] text-muted-foreground space-y-4">
            <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p>Generating {title.toLowerCase()}...</p>
          </div>
        ) : result ? (
          <>
            <div className="flex items-center text-green-600 dark:text-green-500 font-medium text-sm">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Generation complete
            </div>
            
            {editable ? (
              <textarea
                value={result}
                onChange={(e) => onChange?.(e.target.value)}
                className="w-full min-h-[250px] p-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              />
            ) : (
              <div className="bg-background p-4 rounded-lg border border-border text-sm min-h-[100px] text-foreground whitespace-pre-wrap">
                {result}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={onClear}>
                <Trash2 className="w-4 h-4 mr-2" />
                Clear
              </Button>
              <Button variant="outline" size="sm" onClick={onRegenerate}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                <Copy className="w-4 h-4 mr-2" />
                {copied ? "Copied" : "Copy"}
              </Button>
              <div className="w-full sm:w-auto flex gap-2">
                <Button size="sm" variant="default" onClick={handleExportPdf}>
                  <FileDown className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button size="sm" variant="outline" onClick={handleExportTxt}>
                  <FileText className="w-4 h-4 mr-2" />
                  TXT
                </Button>
                <Button size="sm" variant="outline" onClick={handleExportDocx}>
                  <FileText className="w-4 h-4 mr-2" />
                  DOCX
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
