import React, { useState } from 'react';
import { tools } from '../../data/tools';
import { ToolPageLayout } from '../../layouts/ToolPageLayout';
import { Button } from '../../components/ui/Button';
import { generateAI } from '../../services/ai';
import { ToolOutput } from '../../components/ToolOutput';
import { ArrowRight, AlertCircle } from 'lucide-react';

export function EmailWriter() {
  const tool = tools.find(t => t.id === 'ai-email-writer')!;
  
  const [purpose, setPurpose] = useState('');
  const [recipient, setRecipient] = useState('Client');
  const [tone, setTone] = useState('Professional');
  const [length, setLength] = useState('Medium');
  const [extra, setExtra] = useState('');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!purpose.trim()) {
      setError("Please enter the email purpose.");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const response = await generateAI({
        toolId: tool.id,
        prompt: purpose,
        options: { recipient, tone, length, extra }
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
    setPurpose('');
    setExtra('');
  };

  return (
    <ToolPageLayout tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* INPUT SECTION */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">What is the email about? <span className="text-destructive">*</span></label>
            <textarea 
              value={purpose}
              onChange={(e) => { setPurpose(e.target.value); setError(null); }}
              className="w-full min-h-[100px] p-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              placeholder="e.g. Asking for an update on the Q3 marketing report..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Recipient</label>
              <select 
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Client</option>
                <option>Customer</option>
                <option>Manager</option>
                <option>Employer</option>
                <option>Employee</option>
                <option>Teacher</option>
                <option>School</option>
                <option>Friend</option>
                <option>Other</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Tone</label>
              <select 
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Professional</option>
                <option>Formal</option>
                <option>Friendly</option>
                <option>Casual</option>
                <option>Polite</option>
                <option>Persuasive</option>
                <option>Apologetic</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Length</label>
            <select 
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="detailed">Detailed</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Additional Instructions (Optional)</label>
            <textarea 
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              className="w-full min-h-[80px] p-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              placeholder="e.g. Mention that I will be out of office next week."
            />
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
            {isProcessing ? "Generating..." : "Generate Email"}
            {!isProcessing && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>
        </div>

        {/* OUTPUT SECTION */}
        <div className="h-full">
          {!result && !isProcessing && (
            <div className="h-full min-h-[300px] rounded-xl border border-dashed border-border bg-muted/20 flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <p>Configure the options and generate your email.</p>
            </div>
          )}
          
          <ToolOutput 
            result={result}
            isProcessing={isProcessing}
            onClear={handleClear}
            onRegenerate={handleGenerate}
            title="Email"
            editable={true}
            onChange={setResult}
            downloadFilename="email-draft.txt"
          />
        </div>

      </div>
    </ToolPageLayout>
  );
}
