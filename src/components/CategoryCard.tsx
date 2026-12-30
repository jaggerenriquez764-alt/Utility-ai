import React from 'react';
import { Link } from 'react-router-dom';
import { ToolCategory } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { ChevronRight } from 'lucide-react';

export function CategoryCard({ category }: { category: ToolCategory, key?: React.Key }) {
  return (
    <Link to={`/categories?id=${category.id}`} className="block h-full outline-none">
      <Card className="h-full transition-all hover:shadow-md hover:border-primary/50 group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-lg">
            {category.name}
            <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </CardTitle>
          <CardDescription className="mt-2">{category.description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
