import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { categories } from '../data/categories';
import { tools } from '../data/tools';
import { ToolCard } from '../components/ToolCard';

export function Categories() {
  const location = useLocation();
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    if (id && refs.current[id]) {
      refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.search]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
        <p className="text-muted-foreground mt-2">Browse tools organized by their functional domain.</p>
      </div>

      <div className="space-y-16">
        {categories.map((category) => {
          const categoryTools = tools.filter(t => t.categoryId === category.id);
          
          return (
            <section 
              key={category.id} 
              id={category.id}
              ref={(el) => (refs.current[category.id] = el)}
              className="scroll-mt-24 space-y-6"
            >
              <div className="border-b border-border pb-4">
                <h2 className="text-2xl font-semibold">{category.name}</h2>
                <p className="text-muted-foreground mt-1">{category.description}</p>
              </div>
              
              {categoryTools.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {categoryTools.map(tool => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground py-8 italic">No tools available in this category yet.</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
