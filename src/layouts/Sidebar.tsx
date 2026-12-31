import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Home, Settings, Clock, Star, X, Box } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { AdBanner } from '../components/AdBanner';
import { ADSTERRA_ADS } from '../config/ads';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'All Tools', path: '/tools', icon: LayoutGrid },
    { name: 'Categories', path: '/categories', icon: LayoutGrid },
    { name: 'Recently Used', path: '/recent', icon: Clock },
    { name: 'Favorites', path: '/favorites', icon: Star },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b border-border">
        <div className="flex items-center gap-2">
          <img src="/icons/logo-192.png" alt="Utility AI" className="w-8 h-8 rounded-lg" />
          <span className="font-bold text-lg tracking-tight">Utility AI</span>
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col">
        <nav className="py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 1024) onClose();
                }}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )
                }
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto px-3 pb-4 pt-3 border-t border-border/60 flex justify-center shrink-0">
          <AdBanner ad={ADSTERRA_ADS.banner160x300_1} />
        </div>
      </div>
    </aside>
  );
}
