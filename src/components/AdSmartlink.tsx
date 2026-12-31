import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { AdSmartlinkConfig, getSafeHttpsUrl } from '../config/ads';
import { cn } from '../lib/utils';

interface AdSmartlinkProps {
  ad: AdSmartlinkConfig;
  variant?: 'card' | 'link';
  className?: string;
}

export function AdSmartlink({ ad, variant = 'card', className }: AdSmartlinkProps) {
  const safeHref = getSafeHttpsUrl(ad.url);

  if (!safeHref) {
    return null;
  }

  if (variant === 'link') {
    return (
      <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer sponsored nofollow"
        className={cn(
          'inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors',
          className
        )}
      >
        <span>Sponsored</span>
        <ExternalLink className="w-3 h-3" />
      </a>
    );
  }

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer sponsored nofollow"
      className={cn(
        'group flex items-center justify-between gap-4 rounded-xl border border-border bg-card hover:bg-muted/40 p-4 transition-colors shadow-sm',
        className
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground border border-border rounded px-1.5 py-0.5 leading-none">
              Sponsored
            </span>
            <p className="font-medium text-sm text-foreground truncate">
              Discover Recommended Partner Tools
            </p>
          </div>
          <p className="text-xs text-muted-foreground mt-1 truncate">
            Explore curated offers &amp; productivity resources (opens in a new tab).
          </p>
        </div>
      </div>

      <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-primary group-hover:underline">
        Visit
        <ExternalLink className="w-3.5 h-3.5" />
      </span>
    </a>
  );
}
