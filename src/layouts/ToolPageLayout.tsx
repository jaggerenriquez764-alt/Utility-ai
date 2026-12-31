import React from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Tool } from '../types';
import { useFavorites } from '../hooks/useFavorites';
import { cn } from '../lib/utils';
import { AdSmartlink } from '../components/AdSmartlink';
import { AdBanner } from '../components/AdBanner';
import { ADSTERRA_ADS } from '../config/ads';

interface ToolPageLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(tool.id);
  const Icon = tool.icon;

  return (
    <div className="max-w-4xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-6 -ml-4 text-muted-foreground hover:text-foreground" 
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-xl text-primary">
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{tool.name}</h1>
            <p className="text-muted-foreground">{tool.description}</p>
          </div>
        </div>
        
        <Button
          variant="outline"
          onClick={() => toggleFavorite(tool.id)}
          className={cn(favorite && "text-yellow-500 border-yellow-500/50 bg-yellow-500/10")}
        >
          <Star className={cn("w-4 h-4 mr-2", favorite && "fill-current")} />
          {favorite ? "Favorited" : "Add to Favorites"}
        </Button>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm p-6 md:p-8">
        {children}
      </div>

      <div className="mt-8 space-y-6">
        <AdSmartlink ad={ADSTERRA_ADS.smartlink1} variant="card" />
        <div className="flex justify-center xl:hidden">
          <AdBanner ad={ADSTERRA_ADS.banner160x300_1} />
        </div>
      </div>
    </div>
  );
}
