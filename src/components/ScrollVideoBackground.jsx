import { useRef, useState } from 'react';
import { useScrollVideoSync } from '../hooks/useScrollVideoSync';
import './ScrollVideoBackground.css';

export default function ScrollVideoBackground() {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);

  // Enable scroll-synced video playback across entire page
  useScrollVideoSync(videoRef, videoDuration);

  const handleVideoMetadataLoaded = () => {
    if (videoRef.current && videoRef.current.duration) {
      const duration = videoRef.current.duration;
      console.log('Background video metadata loaded:', { duration });
      setVideoDuration(duration);
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div className="scroll-video-background">
      {!videoError ? (
        <video
          ref={videoRef}
          className="scroll-video-background__video"
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleVideoMetadataLoaded}
          onError={() => {
            console.error('Video failed to load');
            setVideoError(true);
          }}
        >
          <source src="/hero_clean.mp4" type="video/mp4" />
        </video>
      ) : (
        <img
          className="scroll-video-background__fallback"
          src="https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1920&q=80"
          alt="Restaurant background"
        />
      )}
      <div className="scroll-video-background__overlay" />
    </div>
  );
}
