import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface VideoPlayerProps {
  url: string;
  platform: 'youtube' | 'zoom' | 'facebook' | 'tiktok' | 'direct';
  isActive?: boolean;
  title?: string;
}

export function VideoPlayer({ url, platform, isActive = false, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extraire l'ID YouTube depuis différents formats d'URL
  const getYouTubeEmbedUrl = (url: string): string | null => {
    // Formats supportés:
    // https://www.youtube.com/watch?v=VIDEO_ID
    // https://youtu.be/VIDEO_ID
    // https://www.youtube.com/embed/VIDEO_ID
    // https://www.youtube.com/live/VIDEO_ID
    
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/live\/)([^&\?\/\s]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        // Paramètres d'embed améliorés pour une meilleure expérience (autoplay désactivé)
        return `https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0&modestbranding=1&playsinline=1`;
      }
    }

    return null;
  };

  // Extraire l'ID Facebook depuis l'URL
  const getFacebookEmbedUrl = (url: string): string | null => {
    // Format: https://www.facebook.com/username/videos/VIDEO_ID/
    if (url.includes('facebook.com')) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`;
    }
    return null;
  };

  // Extraire l'URL TikTok embed
  const getTikTokEmbedUrl = (url: string): string | null => {
    // Format: https://www.tiktok.com/@username/video/VIDEO_ID
    // Format live: https://www.tiktok.com/@username/live
    if (url.includes('tiktok.com')) {
      // Pour TikTok, on utilise l'embed officiel
      return `https://www.tiktok.com/embed/v2/${encodeURIComponent(url)}`;
    }
    return null;
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  // Rendu pour YouTube
  if (platform === 'youtube') {
    const embedUrl = getYouTubeEmbedUrl(url);
    
    if (!embedUrl) {
      return (
        <div className="flex items-center justify-center h-full bg-gray-900 text-white">
          <p>URL YouTube invalide</p>
        </div>
      );
    }

    if (isPlaying || isActive) {
      return (
        <iframe
          src={embedUrl}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title || 'Vidéo YouTube'}
        />
      );
    }

    return null; // L'image de fond sera affichée par le parent
  }

  // Rendu pour Facebook Live
  if (platform === 'facebook') {
    const embedUrl = getFacebookEmbedUrl(url);
    
    if (!embedUrl) {
      return (
        <div className="flex items-center justify-center h-full bg-gray-900 text-white">
          <p>URL Facebook invalide</p>
        </div>
      );
    }

    if (isPlaying || isActive) {
      return (
        <iframe
          src={embedUrl}
          className="w-full h-full"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          title={title || 'Vidéo Facebook'}
        />
      );
    }

    return null;
  }

  // Rendu pour TikTok
  if (platform === 'tiktok') {
    const embedUrl = getTikTokEmbedUrl(url);
    
    if (!embedUrl) {
      return (
        <div className="flex items-center justify-center h-full bg-gray-900 text-white">
          <p>URL TikTok invalide</p>
        </div>
      );
    }

    if (isPlaying || isActive) {
      return (
        <iframe
          src={embedUrl}
          className="w-full h-full"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          title={title || 'Vidéo TikTok'}
        />
      );
    }

    return null;
  }

  // Rendu pour Zoom (redirection externe)
  if (platform === 'zoom') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-[#2d8cff] to-[#0c5eb5] text-white hover:scale-105 transition-transform duration-300"
      >
        <div className="text-6xl mb-4">🎥</div>
        <p className="text-xl mb-2">Rejoindre sur Zoom</p>
        <div className="flex items-center gap-2 text-sm opacity-80">
          <span>Cliquez pour accéder</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </a>
    );
  }

  // Rendu pour liens directs
  if (platform === 'direct') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-[#2596be] to-[#1e7a9a] text-white hover:scale-105 transition-transform duration-300"
      >
        <div className="text-6xl mb-4">🎥</div>
        <p className="text-xl mb-2">Voir en direct</p>
        <div className="flex items-center gap-2 text-sm opacity-80">
          <span>Cliquez pour accéder</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </a>
    );
  }

  return null;
}
