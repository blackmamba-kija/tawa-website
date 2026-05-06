const KNOWN_DOMAINS = [
  'https://tawa.kija',
  'http://tawa.kija',
  'https://tawa.kija.co.tz',
  'http://tawa.kija.co.tz',
  'https://cms.kija.co.tz',
  'http://cms.kija.co.tz',
  'http://localhost:8000',
  'http://127.0.0.1:8000',
];

export const getMediaUrl = (path: string | null | undefined): string => {
  // 1. If it's a data URI or already a full absolute URL, return it immediately
  if (!path) return "";
  if (path.startsWith('http') || path.startsWith('data:')) {
    return path;
  }

  // 2. If it's a local static path, return it as is
  if (path.startsWith('/images/')) {
    return path;
  }

  // 2. Strip any known full domain prefix
  let cleanedPath = path.trim();
  
  // Generic domain stripping
  if (cleanedPath.startsWith('http')) {
      for (const domain of KNOWN_DOMAINS) {
          if (cleanedPath.includes(domain)) {
              cleanedPath = cleanedPath.replace(/^https?:\/\/[^\/]+/, '');
              break;
          }
      }
      // If it still starts with http and wasn't a known domain, it's external (like an S3 bucket)
      if (cleanedPath.startsWith('http')) return cleanedPath;
  }

  // 3. Local static assets that might have been partially cleaned
  if (cleanedPath.startsWith('images/') || cleanedPath.startsWith('/images/')) {
    return cleanedPath.startsWith('/') ? cleanedPath : `/${cleanedPath}`;
  }

  // 4. Build the API media base
  let mediaBase = (import.meta.env.VITE_API_MEDIA_URL || '').trim().replace(/\/$/, '');
  
  // Strip any overlapping suffixes from mediaBase
  while (
    mediaBase.endsWith('/storage') ||
    mediaBase.endsWith('/assets-media') ||
    mediaBase.endsWith('/public')
  ) {
    mediaBase = mediaBase.replace(/\/(storage|assets-media|public)$/, '');
  }

  // 5. Clean the path: remove any storage/public/assets-media prefix combos
  const clean = cleanedPath
    .replace(/^\/?(storage\/|assets-media\/|public\/)+/g, '')
    .replace(/^\/+/g, '');

  // 6. Final Construction
  const cleanBase = mediaBase.replace(/\/+$/, '');
  const cleanPath = clean.replace(/^\/+/, '');
  
  let finalUrl = cleanBase 
    ? `${cleanBase}/assets-media/${cleanPath}`
    : `/assets-media/${cleanPath}`;
  
  // Final safeguard: ensure no double slashes in the path portion
  // while preserving the protocol double slash
  finalUrl = finalUrl.replace(/([^:]\/)\/+/g, "$1");
  
  if (finalUrl.includes('null') || finalUrl.endsWith('/')) {
    finalUrl = '/images/destinations/general/about-min.jpeg';
  }

  console.log(`[Media] Resolved: "${path}" -> "${finalUrl}"`);
  return finalUrl;
};
