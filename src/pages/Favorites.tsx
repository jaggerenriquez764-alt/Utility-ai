import React from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { ToolCard } from '../components/ToolCard';
import { Star } from 'lucide-react';

export function Favorites() {
  const { favoriteTools } = useFavorites();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Favorites</h1>
        <p className="text-muted-foreground mt-2">Your personalized collection of essential tools.</p>
      </div>

      {favoriteTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center border rounded-xl bg-card border-dashed">
          <div className="bg-yellow-500/10 p-4 rounded-full mb-4">
            <Star className="w-8 h-8 text-yellow-600 dark:text-yellow-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
          <p className="text-muted-foreground max-w-md">
            Click the star icon on any tool card to add it to your favorites for quick access.
          </p>
        </div>
      )}
    </div>
  );
}
