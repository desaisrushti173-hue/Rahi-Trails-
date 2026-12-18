import React, { useEffect, useState } from 'react';
import { AlertCircle, Video } from 'lucide-react';
import { getGuideIntroVideo } from '../utils/mediaStorage';

export default function GuideIntroVideo({ guide, compact = false }) {
  const [videoUrl, setVideoUrl] = useState('');
  const [loadError, setLoadError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;
    let objectUrl = '';

    const loadVideo = async () => {
      setIsLoading(true);
      setLoadError('');

      try {
        if (guide.isSampleDemo && !guide.introVideoId) {
          if (isActive) setVideoUrl('/demo-guide-intro.mp4');
          return;
        }

        const video = guide.introVideoId ? await getGuideIntroVideo(guide.introVideoId) : null;

        if (!video) {
          if (isActive) setLoadError('No introduction video has been uploaded yet.');
          return;
        }

        objectUrl = URL.createObjectURL(video);
        if (isActive) setVideoUrl(objectUrl);
      } catch (error) {
        if (isActive) {
          setLoadError(error instanceof Error ? error.message : 'Could not load this video.');
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    loadVideo();
    return () => {
      isActive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [guide.id, guide.introVideoId, guide.isSampleDemo, guide.name]);

  return (
    <div className={`rounded-2xl border border-[#064B50]/10 bg-[#FFF9EF] p-4 ${compact ? '' : 'space-y-3'}`}>
      {!compact && (
        <div className="flex items-center gap-2 text-sm font-bold text-[#064B50]">
          <Video className="h-4 w-4 text-[#0D8585]" />
          <span>Guide introduction</span>
        </div>
      )}

      {videoUrl ? (
        <video
          key={videoUrl}
          src={videoUrl}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-xl bg-[#064B50]"
          aria-label={`Introduction video for ${guide.name}`}
        >
          Your browser does not support video playback.
        </video>
      ) : (
        <div className="flex aspect-video items-center justify-center rounded-xl bg-[#064B50] px-4 text-center text-sm text-white/85">
          {isLoading ? 'Loading video preview…' : loadError}
        </div>
      )}

      {loadError && (
        <p className="flex items-start gap-2 text-xs text-amber-800" role="status">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{loadError}</span>
        </p>
      )}

      {guide.isSampleDemo && (
        <p className="text-xs leading-relaxed text-[#183438]/70">
          Demo placeholder footage (MDN CC0 sample), not a real guide recording. It contains no
          speech and is not communication review evidence.
        </p>
      )}
    </div>
  );
}
