import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { tools } from '../data/tools';
import { categories } from '../data/categories';
import { ToolCard } from '../components/ToolCard';
import { SearchBar } from '../components/SearchBar';
import { Button } from '../components/ui/Button';
import { SearchX } from 'lucide-react';
import { cn } from '../lib/utils';

export function AllTools() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    setSearchQuery(q ? q.toLowerCase() : '');
  }, [location.search]);

  const filteredTools = tools.filter(tool => {
    const matchesCategory = activeCategory ? tool.categoryId === activeCategory : true;
    const matchesSearch = searchQuery 
      ? tool.name.toLowerCase().includes(searchQuery) ||
        tool.description.toLowerCase().includes(searchQuery) ||
        tool.keywords?.some(k => k.toLowerCase().includes(searchQuery)) ||
        categories.find(c => c.id === tool.categoryId)?.name.toLowerCase().includes(searchQuery)
      : true;
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All Tools</h1>
        <p className="text-muted-foreground mt-2">Discover our complete collection of smart utilities.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="w-full md:w-96">
          <SearchBar placeholder="Search across all tools..." />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={activeCategory === null ? "default" : "outline"} 
            size="sm"
            onClick={() => setActiveCategory(null)}
            className="rounded-full"
          >
            All
          </Button>
          {categories.map(category => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className="rounded-full"
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center border rounded-xl bg-card border-dashed">
          <div className="bg-muted p-4 rounded-full mb-4">
            <SearchX className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No tools found</h3>
          <p className="text-muted-foreground max-w-md">
            We couldn't find any tools matching your search criteria. Try adjusting your filters or search term.
          </p>
          <Button 
            variant="outline" 
            className="mt-6"
            onClick={() => {
              setActiveCategory(null);
              // if there's a search, we clear it by navigating without query, handled by SearchBar, but let's just use window.history for simplicity if needed.
              window.history.pushState({}, '', '/tools');
              window.dispatchEvent(new Event('popstate'));
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}
