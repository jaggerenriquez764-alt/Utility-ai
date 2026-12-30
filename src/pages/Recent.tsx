import React from 'react';
import { useRecentTools } from '../hooks/useRecentTools';
import { ToolCard } from '../components/ToolCard';
import { Button } from '../components/ui/Button';
import { Clock } from 'lucide-react';

export function Recent() {
  const { recentTools, clearRecentTools } = useRecentTools();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Recently Used</h1>
          <p className="text-muted-foreground mt-2">Pick up right where you left off.</p>
        </div>
        {recentTools.length > 0 && (
          <Button variant="outline" onClick={clearRecentTools} size="sm">
            Clear History
          </Button>
        )}
      </div>

      {recentTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recentTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center border rounded-xl bg-card border-dashed">
          <div className="bg-muted p-4 rounded-full mb-4">
            <Clock className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No recent tools</h3>
          <p className="text-muted-foreground max-w-md">
            Tools you use will appear here for quick access in the future.
          </p>
        </div>
      )}
    </div>
  );
}
