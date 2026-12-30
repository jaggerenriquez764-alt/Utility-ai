import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { tools } from '../data/tools';
import { ToolPageLayout } from '../layouts/ToolPageLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { FileUpload } from '../components/FileUpload';
import { Sparkles, ArrowRight, Download, Copy, CheckCircle2 } from 'lucide-react';

export function ToolPlaceholder() {
  const { id } = useParams();
  const tool = tools.find(t => t.id === id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!tool) {
    return <Navigate to="/tools" replace />;
  }

  const handleAction = () => {
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Reset success state after a while
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  const isFileTool = tool.categoryId === 'file-image-tools' || tool.categoryId === 'pdf-document-tools';
  const isAITool = tool.categoryId === 'ai-tools';

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-8">
        
        {/* Placeholder Warning */}
        <div className="bg-primary/10 text-primary border border-primary/20 rounded-lg p-4 flex items-start gap-3">
          <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm">Phase 1 Preview</h4>
            <p className="text-sm mt-1 opacity-90">
              This is the professional UI layout for the {tool.name}. The actual functionality (AI processing, file conversion, etc.) will be integrated in future phases via the backend services.
            </p>
          </div>
        </div>

        {/* Dynamic Input Area */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Input</h3>
          
          {isFileTool ? (
            <FileUpload 
              onFileSelect={(file) => console.log('File selected:', file)} 
              accept={tool.id === 'image-converter' ? 'image/*' : undefined}
            />
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Prompt or Content</label>
                <textarea 
                  className="w-full min-h-[120px] p-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                  placeholder="Enter your text here..."
                ></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Setting Option</label>
                  <Input placeholder="Optional parameter" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-4 border-t border-border">
          <Button 
            size="lg" 
            onClick={handleAction} 
            disabled={isProcessing}
            className="w-full sm:w-auto"
          >
            {isProcessing ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : (
              <span className="flex items-center">
                {isAITool ? "Generate with AI" : "Process Tool"}
                <ArrowRight className="ml-2 w-4 h-4" />
              </span>
            )}
          </Button>
        </div>

        {/* Mock Output Area */}
        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isSuccess ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-6 bg-muted rounded-xl border border-border space-y-4">
            <div className="flex items-center text-green-600 dark:text-green-500 font-medium">
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Processing complete
            </div>
            
            <div className="bg-background p-4 rounded-lg border border-border text-sm min-h-[100px] text-muted-foreground flex items-center justify-center">
              Output will appear here once the tool is fully implemented.
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" size="sm">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </div>

      </div>
    </ToolPageLayout>
  );
}
