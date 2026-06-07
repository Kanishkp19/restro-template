import { useEffect, useRef } from 'react';

/**
 * Synchronizes video playback with scroll position across the entire document
 * @param {React.RefObject} videoRef - Reference to video element
 * @param {number} videoDuration - Total video duration in seconds
 */
export function useScrollVideoSync(videoRef, videoDuration) {
  const rafIdRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current || !videoDuration) {
      console.log('useScrollVideoSync: waiting for video', { 
        hasRef: !!videoRef.current, 
        duration: videoDuration 
      });
      return;
    }

    const video = videoRef.current;

    const handleScroll = () => {
      // Cancel previous frame request if still pending
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      // Schedule update for next animation frame
      rafIdRef.current = requestAnimationFrame(() => {
        // Calculate total scrollable height
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPosition = window.scrollY;
        
        // Calculate progress from 0 to 1 based on entire page scroll
        const progress = scrollHeight > 0 ? Math.min(Math.max(scrollPosition / scrollHeight, 0), 1) : 0;
        const targetTime = progress * videoDuration;

        // Only update if change is significant (> 0.016s = ~1 frame at 60fps)
        if (Math.abs(video.currentTime - targetTime) > 0.016) {
          video.currentTime = targetTime;
          console.log('Video synced:', { 
            scrollPosition, 
            scrollHeight,
            progress: progress.toFixed(2), 
            targetTime: targetTime.toFixed(2) 
          });
        }
      });
    };

    // Initial frame set
    handleScroll();

    // Passive event listener for scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Also listen for resize events to recalculate on window resize
    window.addEventListener('resize', handleScroll, { passive: true });

    console.log('useScrollVideoSync: initialized', { 
      duration: videoDuration,
      scrollHeight: document.documentElement.scrollHeight - window.innerHeight
    });

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [videoRef, videoDuration]);
}
