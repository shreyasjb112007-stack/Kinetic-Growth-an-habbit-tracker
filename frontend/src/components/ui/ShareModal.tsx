import React, { useRef, useState, useEffect } from 'react';
import { toPng } from 'html-to-image';
import ShareCard from './ShareCard';
import { useUploadMomentImage } from '../../api/hooks';

interface ShareModalProps {
  momentId: string;
  habitName: string;
  streak: number;
  userName?: string;
  onClose: () => void;
}

export default function ShareModal({
  momentId,
  habitName,
  streak,
  userName,
  onClose,
}: ShareModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const uploadImage = useUploadMomentImage();

  const shareUrl = `${window.location.origin}/s/${momentId}`;
  const shareTitle = `I hit a ${streak}-day streak on ${habitName}!`;
  const shareText = `Check out my ${streak}-day streak on Kinetic Growth 🚀`;

  // One-time background sync of the card image for Open Graph previews
  useEffect(() => {
    let isMounted = true;
    const timer = setTimeout(async () => {
      if (cardRef.current && isMounted) {
        try {
          const dataUrl = await toPng(cardRef.current, {
            skipFonts: true,
            pixelRatio: 2,
          });
          if (isMounted) {
            uploadImage.mutate({ momentId, imageData: dataUrl });
          }
        } catch (e) {
          console.warn('Background card capture warning:', e);
        }
      }
    }, 500);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [momentId]); // eslint-disable-line react-hooks/exhaustive-deps

  const canWebShare = typeof navigator !== 'undefined' && !!navigator.share;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  async function handleShare() {
    if (canWebShare && isMobile && cardRef.current) {
      try {
        setDownloading(true);
        const dataUrl = await toPng(cardRef.current, { skipFonts: true, pixelRatio: 2 });
        const res = await fetch(dataUrl);
        const blob = await res.blob();
        const file = new File([blob], 'kinetic-growth-streak.png', { type: 'image/png' });

        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            url: shareUrl,
            files: [file],
          });
          return;
        }
      } catch (e) {
        console.warn('Native share canceled or failed', e);
      } finally {
        setDownloading(false);
      }
    }

    // Fallback or Desktop: Copy Link
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  }

  async function handleDownload() {
    if (!cardRef.current) return;
    try {
      setDownloading(true);
      const dataUrl = await toPng(cardRef.current, {
        skipFonts: true,
        pixelRatio: 2,
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `kinetic-growth-${streak}-day-streak.png`;
      a.click();
    } catch (e) {
      console.error('Failed to download image', e);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative bg-surface-container-lowest dark:bg-surface-container-high rounded-3xl
        shadow-elevated border border-outline-variant/30 w-full max-w-md overflow-hidden flex flex-col items-center"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-on-surface-variant
            hover:bg-surface-container-low dark:hover:bg-surface-container transition-colors z-10"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Header */}
        <div className="px-6 pt-6 pb-3 text-center">
          <span className="text-4xl block mb-1">🎉</span>
          <h2 className="font-headline-md text-headline-md text-on-background">
            Share Your Momentum!
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant opacity-70 mt-1">
            {streak} days of {habitName} — keep going!
          </p>
        </div>

        {/* Instant Card Preview container */}
        <div className="px-6 py-2 w-full flex justify-center overflow-hidden">
          <div
            className="w-full rounded-2xl shadow-elevated overflow-hidden flex justify-center items-center bg-black/40"
            style={{ maxWidth: 400, aspectRatio: '16/9' }}
          >
            <div
              style={{
                width: 480,
                height: 270,
                transform: 'scale(0.8)',
                transformOrigin: 'center center',
              }}
            >
              <div ref={cardRef}>
                <ShareCard habitName={habitName} streak={streak} userName={userName} />
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pt-3 pb-6 w-full space-y-2.5">
          {/* Primary Action: Native Share / Copy Link */}
          <button
            onClick={handleShare}
            disabled={downloading}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
              bg-primary text-on-primary font-bold font-label-md text-label-md
              hover:scale-[1.01] active:scale-95 transition-all shadow-soft"
          >
            <span className="material-symbols-outlined text-[20px]">
              {copied ? 'check' : canWebShare && isMobile ? 'share' : 'link'}
            </span>
            {copied
              ? 'Link Copied to Clipboard!'
              : canWebShare && isMobile
                ? 'Share via Apps 🎉'
                : 'Copy Public Share Link'}
          </button>

          {/* Secondary Action: Download PNG */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl
              border border-outline-variant text-on-surface-variant font-bold font-label-md text-label-md
              hover:bg-surface-container-low dark:hover:bg-surface-container
              active:scale-95 transition-all disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">
              {downloading ? 'hourglass_top' : 'download'}
            </span>
            {downloading ? 'Preparing Image...' : 'Download Image Card (PNG)'}
          </button>
        </div>
      </div>
    </div>
  );
}
