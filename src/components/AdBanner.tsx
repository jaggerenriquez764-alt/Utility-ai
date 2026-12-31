import React, { useMemo } from 'react';
import { AdBannerConfig, getSafeHttpsUrl } from '../config/ads';
import { cn } from '../lib/utils';

interface AdBannerProps {
  ad: AdBannerConfig;
  className?: string;
  showLabel?: boolean;
}

const KEY_PATTERN = /^[a-f0-9]{16,64}$/i;

export function AdBanner({ ad, className, showLabel = true }: AdBannerProps) {
  const safeSrc = getSafeHttpsUrl(ad.scriptSrc);
  const safeKey = KEY_PATTERN.test(ad.key) ? ad.key : null;

  const srcDoc = useMemo(() => {
    if (!safeSrc || !safeKey) {
      return '';
    }

    const escapedSrc = JSON.stringify(safeSrc);
    const optionsJson = JSON.stringify({
      key: safeKey,
      format: 'iframe',
      height: ad.height,
      width: ad.width,
      params: {},
    });

    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${ad.width}px;
        height: ${ad.height}px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      window.atOptions = ${optionsJson};
    </script>
    <script data-cfasync="false" src=${escapedSrc}></script>
  </body>
</html>`;
  }, [safeSrc, safeKey, ad.height, ad.width]);

  if (!srcDoc) {
    return null;
  }

  const sizeClass =
    ad.width === 160 && ad.height === 600
      ? 'w-[160px] h-[600px]'
      : 'w-[160px] h-[300px]';

  return (
    <div
      className={cn('flex flex-col items-center justify-center shrink-0', className)}
      aria-label="Advertisement"
    >
      {showLabel && (
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/70 mb-1.5 select-none">
          Advertisement
        </span>
      )}
      <div
        className={cn(
          'overflow-hidden rounded-lg border border-border/60 bg-muted/20 flex items-center justify-center',
          sizeClass
        )}
      >
        <iframe
          title={`Advertisement ${ad.name}`}
          srcDoc={srcDoc}
          width={ad.width}
          height={ad.height}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
          className={cn('border-0 block', sizeClass)}
        />
      </div>
    </div>
  );
}
