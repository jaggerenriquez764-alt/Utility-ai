import React, { useState } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { generateAI } from '../../services/ai';
import { ToolOutput } from '../../components/ToolOutput';
import { ArrowRight, AlertCircle } from 'lucide-react';

export function Summarizer() {
  const tool = tools.find(t => t.id === 'ai-text-summarizer')!;
  
  const [text, setText] = useState('');
  const [length, setLength] = useState('Medium');
  const [style, setStyle] = useState('Paragraph');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError("Please paste some text to summarize.");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const response = await generateAI({
        toolId: tool.id,
        prompt: text,
        options: { length, style }
      });
      setResult(response.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setResult(null);
    setText('');
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT SECTION */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Original Text <span className="text-destructive">*</span></label>
            <textarea 
              value={text}
              onChange={(e) => { setText(e.target.value); setError(null); }}
              className="w-full min-h-[200px] p-4 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              placeholder="Paste your long article, document, or text here..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Summary Length</label>
              <select 
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Short</option>
                <option>Medium</option>
                <option>Detailed</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Summary Style</label>
              <select 
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Paragraph</option>
                <option>Bullet Points</option>
                <option>Key Points</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md flex items-center">
              <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
              {error}
            </div>
          )}

          <Button 
            size="lg" 
            onClick={handleGenerate} 
            disabled={isProcessing}
            className="w-full"
          >
            {isProcessing ? "Summarizing..." : "Summarize"}
            {!isProcessing && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full">
          {!result && !isProcessing && (
            <div className="h-full min-h-[300px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <p>Your summary will appear here.</p>
            </div>
          )}
          
          <ToolOutput 
            result={result}
            isProcessing={isProcessing}
            onClear={handleClear}
            onRegenerate={handleGenerate}
            title="Summary"
            editable={true}
            onChange={setResult}
            downloadFilename="summary.txt"
          />
        </div>

      </div>
    </ToolPageLayout>
  );
}
