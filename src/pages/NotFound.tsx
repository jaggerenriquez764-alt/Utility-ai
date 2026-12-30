import React from 'react';
import { FileQuestion, Search, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
        <FileQuestion className="w-10 h-10" />
      </div>
      <h1 className="text-3xl font-bold mb-3">Page not found</h1>
      <p className="text-muted-foreground max-w-md mb-8">
        We couldn't find the page you were looking for. It might have been moved or doesn't exist.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild size="lg">
          <Link to="/">
            <Home className="w-4 h-4 mr-2" /> Back Home
          </Link>
        </Button>
        <Button variant="outline" asChild size="lg">
          <Link to="/tools">
            <Search className="w-4 h-4 mr-2" /> Explore Tools
          </Link>
        </Button>
      </div>
    </div>
  );
}
