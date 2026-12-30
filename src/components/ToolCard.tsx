import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronRight } from 'lucide-react';
import { Tool } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { useFavorites } from '../hooks/useFavorites';
import { useRecentTools } from '../hooks/useRecentTools';
import { cn } from '../lib/utils';

interface ToolCardProps {
  key?: React.Key;
  tool: Tool;
  className?: string;
}

export function ToolCard({ tool, className }: ToolCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addRecentTool } = useRecentTools();
  const favorite = isFavorite(tool.id);

  const Icon = tool.icon;

  return (
    <Card className={cn("group flex flex-col justify-between transition-all hover:shadow-md hover:border-primary/50", className)}>
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
            <Icon className="w-6 h-6" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-8 w-8 text-muted-foreground hover:text-yellow-500", favorite && "text-yellow-500")}
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(tool.id);
            }}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Star className={cn("h-5 w-5", favorite && "fill-current")} />
          </Button>
        </div>
        <CardTitle className="text-lg">{tool.name}</CardTitle>
        <CardDescription className="line-clamp-2 mt-1">{tool.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto pt-0 pb-6">
        <Link 
          to={tool.route} 
          onClick={() => addRecentTool(tool.id)}
          className="inline-flex w-full"
        >
          <Button className="w-full justify-between" variant="secondary">
            Open Tool
            <ChevronRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
