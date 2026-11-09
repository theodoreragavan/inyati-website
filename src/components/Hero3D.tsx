/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';

interface Hero3DProps {
  onOpenConsultation?: () => void;
}

export default function Hero3D({ onOpenConsultation }: Hero3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Listen for consultation requests from inside the 3D sheet
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'OPEN_CONSULTATION') {
        if (onOpenConsultation) onOpenConsultation();
      }
    };
    window.addEventListener('message', handleMessage);

    // Synchronize parent scroll with the 3D construction timeline
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setScrollProgress(progress);

      // Pass scroll position down to the 3D viewport window
      try {
        const iframeWin = iframeRef.current?.contentWindow;
        if (iframeWin) {
          if (typeof (iframeWin as any).setScrollProgress === 'function') {
            (iframeWin as any).setScrollProgress(progress);
          }
          iframeWin.postMessage({ scrollProgress: progress }, '*');
        }
      } catch {
        // Cross-origin fallback handled gracefully
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [onOpenConsultation]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[580vh] sm:h-[320vh] bg-[#f2efe7]"
      id="hero-3d-experience"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-Bleed 3D Engine Frame - pointer-events-none ensures window wheel & touch gestures scroll the main webpage seamlessly without scroll-jacking or jumping */}
        <iframe
          ref={iframeRef}
          src="/hero-3d/index.html?v=20261105_02"
          title="Inyati Flat-to-3D Interactive Construction Engine"
          className="w-full h-full border-0 select-none pointer-events-none"
          loading="eager"
          onLoad={() => {
            try {
              const iframeWin = iframeRef.current?.contentWindow;
              if (iframeWin) {
                if (typeof (iframeWin as any).setScrollProgress === 'function') {
                  (iframeWin as any).setScrollProgress(scrollProgress);
                }
                iframeWin.postMessage({ scrollProgress: scrollProgress }, '*');
              }
            } catch {
              // Ignore
            }
          }}
        />
      </div>
    </div>
  );
}
