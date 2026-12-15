import { resolveAssetUrl } from '../services/api';

export function extractYouTubeId(url = '') {
  if (!url) return null;
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([A-Za-z0-9_-]{11})/,
    /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const rx of patterns) {
    const match = trimmed.match(rx);
    if (match?.[1]) return match[1];
  }
  return null;
}

export function normalizeVideoItem(video) {
  const ytId = extractYouTubeId(video.video_url || '');
  const embedUrl = ytId
    ? `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`
    : resolveAssetUrl(video.video_url || '');
  const thumbnailUrl = video.thumbnail_url
    ? resolveAssetUrl(video.thumbnail_url)
    : ytId
      ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
      : '';

  return {
    ...video,
    isYouTube: Boolean(ytId),
    youtubeId: ytId,
    playableUrl: embedUrl,
    resolvedThumbnail: thumbnailUrl,
  };
}
