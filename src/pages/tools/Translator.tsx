import React, { useState } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { generateAI } from '../../services/ai';
import { ToolOutput } from '../../components/ToolOutput';
import { ArrowRight, AlertCircle, ArrowLeftRight } from 'lucide-react';

const LANGUAGES = [
  'Auto Detect', 'English', 'Urdu', 'Arabic', 'Spanish', 
  'French', 'German', 'Hindi', 'Chinese', 'Japanese', 
  'Portuguese', 'Russian'
];

export function Translator() {
  const tool = tools.find(t => t.id === 'ai-translator')!;
  
  const [sourceText, setSourceText] = useState('');
  const [sourceLang, setSourceLang] = useState('Auto Detect');
  const [targetLang, setTargetLang] = useState('English');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setError("Please enter text to translate.");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const response = await generateAI({
        toolId: tool.id,
        prompt: sourceText,
        options: { sourceLang, targetLang }
      });
      setResult(response.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSwap = () => {
    if (sourceLang !== 'Auto Detect') {
      const currentSource = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(currentSource);
      if (result) {
        setSourceText(result);
        setResult(sourceText);
      }
    }
  };

  const handleClear = () => {
    setResult(null);
    setSourceText('');
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        
        <div className="flex flex-col md:flex-row items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
          <div className="w-full md:flex-1">
            <label className="text-xs text-muted-foreground uppercase font-semibold mb-1 block">From</label>
            <select 
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {LANGUAGES.map(lang => <option key={lang}>{lang}</option>)}
            </select>
          </div>
          
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full mt-5 shrink-0" 
            onClick={handleSwap}
            disabled={sourceLang === 'Auto Detect'}
            title="Swap Languages"
          >
            <ArrowLeftRight className="w-4 h-4 text-muted-foreground" />
          </Button>

          <div className="w-full md:flex-1">
            <label className="text-xs text-muted-foreground uppercase font-semibold mb-1 block">To</label>
            <select 
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {LANGUAGES.filter(l => l !== 'Auto Detect').map(lang => <option key={lang}>{lang}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <textarea 
              value={sourceText}
              onChange={(e) => { setSourceText(e.target.value); setError(null); }}
              className="w-full min-h-[250px] p-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              placeholder="Enter text to translate..."
            />
            
            {error && (
              <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md flex items-center">
                <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                {error}
              </div>
            )}

            <Button 
              size="lg" 
              onClick={handleTranslate} 
              disabled={isProcessing}
              className="w-full"
            >
              {isProcessing ? "Translating..." : "Translate"}
              {!isProcessing && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
          </div>

          <div className="h-full">
            {!result && !isProcessing && (
              <div className="h-full min-h-[250px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
                <p>Translation will appear here.</p>
              </div>
            )}
            
            <ToolOutput 
              result={result}
              isProcessing={isProcessing}
              onClear={handleClear}
              onRegenerate={handleTranslate}
              title="Translation"
              editable={true}
              onChange={setResult}
              downloadFilename={`translation-${targetLang.toLowerCase()}.txt`}
            />
          </div>
        </div>

      </div>
    </ToolPageLayout>
  );
}
