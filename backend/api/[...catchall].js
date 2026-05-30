export default async function handler(req, res) {
  // CONFIGURATION
  const targetHost = 'cms.kija.co.tz';
  const targetOrigin = `https://${targetHost}`;
  
  // LOGGING (Visible in Vercel real-time logs ONLY, not browser)
  console.log(`[Proxy Request] Method: ${req.method} | URL: ${req.url}`);

  // ROBUST PATH RESOLUTION
  // In Vercel, when using a catch-all [...xxx].js, req.url often becomes the destination path
  // We prefer the original URL if Vercel provides it in headers, or normalize req.url
  let originalUrl = req.headers['x-now-route-as'] || req.headers['x-forwarded-url'] || req.url || '';
  
  // If the URL is already decoded or contains weird Vercel suffixes, clean it
  let cleanPath = originalUrl.split('?')[0]; // Remove query for now
  
  // Normalize the path
  if (!cleanPath.startsWith('/')) cleanPath = '/' + cleanPath;

  // HANDLE LOGIC - Determine what kind of path we have
  let targetPath = cleanPath;

  // 1. If it's an API request, ensure it has ONE /api/ prefix
  if (targetPath.includes('/api/')) {
    // Remove everything before /api/ to fix double-prefixing or weird Vercel internal paths
    targetPath = '/api/' + targetPath.split('/api/').pop();
  } else if (!targetPath.startsWith('/storage/') && !targetPath.startsWith('/assets-media/') && !targetPath.startsWith('/images/') && !targetPath.startsWith('/sanctum/')) {
    // If it's a "naked" path like 'home' or 'news/latest', prepend /api/
    targetPath = '/api' + (targetPath.startsWith('/') ? targetPath : '/' + targetPath);
  }

  // 2. Perform established mapping transformations
  if (targetPath.startsWith('/api/backend/')) {
    targetPath = targetPath.replace('/api/backend/', '/api/');
  } else if (targetPath.startsWith('/api/storage/')) {
    targetPath = targetPath.replace('/api/storage/', '/storage/');
  } else if (targetPath.startsWith('/api/images/')) {
    targetPath = targetPath.replace('/api/images/', '/images/');
  } else if (targetPath.startsWith('/api/sanctum/')) {
    targetPath = targetPath.replace('/api/sanctum/', '/sanctum/');
  } else if (targetPath.startsWith('/api/assets-media/')) {
    targetPath = targetPath.replace('/api/assets-media/', '/assets-media/');
  }

  // Preserve query string if present
  const queryString = req.url.includes('?') ? '?' + req.url.split('?')[1] : '';
  const targetUrl = targetOrigin + targetPath + queryString;

  try {
    const isStaticAsset =
      targetPath.startsWith('/storage') || targetPath.startsWith('/assets-media') || targetPath.startsWith('/images');

    // Headers - Optimization for CORS and LiteSpeed
    const headers = {
      'Accept': req.headers['accept'] || '*/*',
      'User-Agent': req.headers['user-agent'] || 'VercelProxy/1.1',
      'Host': targetHost, // FORCE target host for LiteSpeed
      'X-Forwarded-For': req.headers['x-forwarded-for'] || '',
      'X-Forwarded-Host': targetHost,
      'X-Forwarded-Proto': 'https',
    };

    // Forward Authentication and Content-Type
    if (req.headers['authorization']) headers['Authorization'] = req.headers['authorization'];
    if (req.headers['content-type']) headers['Content-Type'] = req.headers['content-type'];
    if (req.headers['accept-language']) headers['Accept-Language'] = req.headers['accept-language'];
    if (req.headers['referer']) headers['Referer'] = req.headers['referer'];

    const fetchOptions = {
      method: req.method,
      headers: headers,
      redirect: 'follow', // Follow redirects from the backend (like / -> /login)
    };

    // Forward the request body for non-GET requests
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      if (typeof req.body === 'object') {
        fetchOptions.body = JSON.stringify(req.body);
      } else if (req.body) {
        fetchOptions.body = req.body;
      }
    }

    const response = await fetch(targetUrl, fetchOptions);
    
    // Debug 404 in Vercel logs
    if (response.status === 404) {
       console.log(`[Proxy 404] Resource not found on backend: ${targetUrl}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Forward important headers from the backend
    const resContentType = response.headers.get('content-type');
    if (resContentType) res.setHeader('Content-Type', resContentType);

    const resCacheControl = response.headers.get('cache-control');
    if (resCacheControl) {
       res.setHeader('Cache-Control', resCacheControl);
    } else if (isStaticAsset) {
       res.setHeader('Cache-Control', 'public, max-age=3600, must-revalidate');
    }

    res.status(response.status).send(buffer);
  } catch (err) {
    console.error(`[Proxy Fatal Error] Backend ${targetHost} Unreachable:`, err.message);
    res.status(502).json({ 
      error: 'Backend Gateway Error', 
      details: err.message, 
      targetUrl,
      help: 'Ensure your backend server is online and responding at ' + targetOrigin
    });
  }
}
