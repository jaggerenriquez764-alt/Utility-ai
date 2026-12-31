import React from 'react';
import { Link } from 'react-router-dom';
import { Box } from 'lucide-react';
import { AdSmartlink } from './AdSmartlink';
import { ADSTERRA_ADS } from '../config/ads';

export function Footer() {
  return (
    <footer className="w-full border-t border-border mt-auto pt-8 pb-8 flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-2 mb-4 text-foreground">
        <img src="/icons/logo-192.png" alt="Utility AI" className="w-6 h-6 rounded" />
        <span className="font-semibold text-lg">Utility AI</span>
      </div>
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">
        Smart Tools. One Place. Create, convert, translate, summarize, and generate with powerful utility tools.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm font-medium">
        <Link to="/tools" className="text-muted-foreground hover:text-foreground transition-colors">
          All Tools
        </Link>
        <Link to="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
          Categories
        </Link>
        <span className="text-muted-foreground/50 hidden md:inline">|</span>
        <span className="text-muted-foreground cursor-not-allowed" title="Placeholder">Privacy</span>
        <span className="text-muted-foreground cursor-not-allowed" title="Placeholder">Terms</span>
        <AdSmartlink ad={ADSTERRA_ADS.smartlink1} variant="link" />
      </div>
      <div className="mt-8 text-xs text-muted-foreground/60">
        &copy; {new Date().getFullYear()} Utility AI. All rights reserved. Version 1.0.0
      </div>
    </footer>
  );
}
