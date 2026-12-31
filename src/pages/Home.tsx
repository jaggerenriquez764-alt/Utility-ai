import React from 'react';
import { tools } from '../data/tools';
import { categories } from '../data/categories';
import { ToolCard } from '../components/ToolCard';
import { CategoryCard } from '../components/CategoryCard';
import { SearchBar } from '../components/SearchBar';
import { ArrowRight, Box, Clock, Heart, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { AdSmartlink } from '../components/AdSmartlink';
import { AdBanner } from '../components/AdBanner';
import { ADSTERRA_ADS } from '../config/ads';

export function Home() {
  const navigate = useNavigate();
  const [recentTools] = useLocalStorage<string[]>('utility-ai-recent', []);
  const [favorites] = useLocalStorage<string[]>('utility-ai-favorites', []);

  // Filter tools
  const popularTools = tools.filter(t => t.popular).slice(0, 4);
  const recentToolObjs = recentTools
    .map(id => tools.find(t => t.id === id))
    .filter((t): t is typeof tools[0] => t !== undefined)
    .slice(0, 4);
    
  const favoriteToolObjs = favorites
    .map(id => tools.find(t => t.id === id))
    .filter((t): t is typeof tools[0] => t !== undefined)
    .slice(0, 4);

  return (
    <div className="space-y-12 pb-10">
      {/* Hero Section */}
      <section className="relative px-6 py-20 rounded-3xl overflow-hidden bg-primary/5 border border-primary/10 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-3xl opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        
        <div className="relative z-10 space-y-6 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/5 mb-2 overflow-hidden shadow-sm">
            <img src="/icons/logo-192.png" alt="Utility AI Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            Utility AI
          </h1>
          <h2 className="text-2xl md:text-3xl text-primary font-medium tracking-tight">
            Smart Tools. One Place.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-center">
            Create, convert, translate, summarize and generate with a professional collection of powerful browser-based tools.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-6 w-full max-w-md justify-center">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link to="/tools">
                Explore Tools <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-background" onClick={() => document.getElementById('global-search')?.focus()}>
              <Search className="w-4 h-4 mr-2" /> Search Tools
            </Button>
          </div>
        </div>
      </section>

      {/* Global Search Mobile Fallback (Hidden on Desktop if Topbar has it, but requested in prompt to have prominent search) */}
      <section className="max-w-2xl mx-auto -mt-6 relative z-20">
         <div className="bg-background shadow-lg rounded-full border border-border/50 p-2">
            <SearchBar placeholder="Search tools..." id="global-search" />
         </div>
      </section>

      {/* Popular Tools */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Popular Tools</h2>
            <p className="text-muted-foreground mt-1 text-sm">Most frequently used utilities by professionals.</p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link to="/tools">
              View all tools <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Recently Used */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold tracking-tight">Recently Used</h2>
            </div>
            <Button variant="link" asChild size="sm" className="h-8">
              <Link to="/recent">View all</Link>
            </Button>
          </div>
          
          {recentToolObjs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentToolObjs.map(tool => (
                <ToolCard key={`recent-${tool.id}`} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-muted/20 p-8 text-center flex flex-col items-center justify-center h-[240px]">
               <Clock className="w-8 h-8 text-muted-foreground/50 mb-3" />
               <p className="text-muted-foreground font-medium">No recently used tools yet</p>
               <p className="text-sm text-muted-foreground/80 mt-1">Tools you open will appear here for quick access.</p>
            </div>
          )}
        </section>

        {/* Favorites */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold tracking-tight">Favorites</h2>
            </div>
            <Button variant="link" asChild size="sm" className="h-8">
              <Link to="/favorites">View all</Link>
            </Button>
          </div>
          
          {favoriteToolObjs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteToolObjs.map(tool => (
                <ToolCard key={`fav-${tool.id}`} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-muted/20 p-8 text-center flex flex-col items-center justify-center h-[240px]">
               <Heart className="w-8 h-8 text-muted-foreground/50 mb-3" />
               <p className="text-muted-foreground font-medium">Your favorite tools will appear here</p>
               <p className="text-sm text-muted-foreground/80 mt-1">Click the heart icon on any tool to save it.</p>
            </div>
          )}
        </section>
      </div>

      {/* Sponsored Resource */}
      <section aria-label="Sponsored recommendation">
        <AdSmartlink ad={ADSTERRA_ADS.smartlink1} variant="card" />
      </section>

      {/* Categories */}
      <section className="space-y-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Browse by Category</h2>
            <p className="text-muted-foreground mt-1 text-sm">Find the right tool for your specific needs.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Mobile / Tablet Banner */}
      <div className="flex justify-center xl:hidden pt-2">
        <AdBanner ad={ADSTERRA_ADS.banner160x300_1} />
      </div>
    </div>
  );
}
