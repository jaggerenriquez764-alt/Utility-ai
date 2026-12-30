import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  id?: string;
}

export function SearchBar({ placeholder = "Search tools...", className, autoFocus, id }: SearchBarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');

  // Sync state with URL if on the all tools page
  useEffect(() => {
    if (location.pathname === '/tools') {
      const params = new URLSearchParams(location.search);
      setQuery(params.get('q') || '');
    }
  }, [location.search, location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
    } else {
      if (location.pathname === '/tools') {
        navigate('/tools');
      }
    }
  };

  const clearSearch = () => {
    setQuery('');
    if (location.pathname === '/tools') {
      navigate('/tools');
    }
  };

  return (
    <form onSubmit={handleSearch} className={`relative flex items-center w-full max-w-md ${className || ''}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        id={id}
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-9 pr-10 rounded-full bg-muted/50 border-transparent focus-visible:border-primary focus-visible:bg-background"
        autoFocus={autoFocus}
      />
      {query && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-foreground rounded-full"
          onClick={clearSearch}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Clear search</span>
        </Button>
      )}
    </form>
  );
}
