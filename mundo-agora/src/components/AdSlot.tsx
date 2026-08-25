import { useEffect, useRef } from 'react';
import { SITE } from '../config/site';

interface AdSlotProps {
  slotId: string;
  className?: string;
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
}

export function AdSlot({ slotId, className = '', format = 'auto' }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const isDev = (import.meta as any).env?.DEV ?? false;

  useEffect(() => {
    if (isDev) return;
    if (!adRef.current) return;

    try {
      // @ts-ignore
      if (window.adsbygoogle) {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (e) {
      console.error('AdSense error:', e);
    }
  }, [isDev]);

  // Em desenvolvimento, mostra placeholder
  if (isDev) {
    return (
      <div className={`ad-placeholder ${className}`}>
        <span className="font-medium">Espaço Publicitário ({slotId})</span>
      </div>
    );
  }

  const formatMap = {
    auto: 'auto',
    rectangle: 'rectangle',
    vertical: 'vertical',
    horizontal: 'horizontal',
  };

  return (
    <div className={`flex justify-center ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={SITE.adsenseClientId}
        data-ad-slot={slotId}
        data-ad-format={formatMap[format]}
        data-full-width-responsive="true"
      />
    </div>
  );
}
