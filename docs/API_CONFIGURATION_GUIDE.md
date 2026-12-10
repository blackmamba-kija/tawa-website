# TAWA API Configuration & Integration Guide

This guide outlines the procedure for configuring and maintaining the API bridge between the **Laravel 11 Backend** and the **React/Vite Frontend**.

## 1. Backend Configuration (Laravel)

The backend acts as the single source of truth for all conservation data and institutional information.

### Environment Variable Settings (`.env`)
Ensure the following variables are set correctly to allow the frontend to communicate:

```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:8080

# Sanctuary Settings (for local dev)
SANCTUM_STATEFUL_DOMAINS=localhost:8080

# CORS settings
CORS_ALLOWED_ORIGINS=http://localhost:8080
```

### Middleware Configuration (`bootstrap/app.php`)
The system uses Laravel Sanctum for authentication. The configuration in `bootstrap/app.php` ensures the API is stateful and handles authentication tokens correctly.

```php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->statefulApi();
    $middleware->validateCsrfTokens(except: [
        'api/login',
        'api/subscribe',
    ]);
})
```

---

## 2. Frontend Configuration (React/Vite)

The frontend communicates with the backend via **Axios**, using a centralized API client found in `src/api/index.ts`.

### Environment Variables (`.env`)
The frontend needs to know where the API and media assets are located.

```env
VITE_API_BASE_URL=http://localhost:8000/api/
VITE_API_MEDIA_URL=http://localhost:8000/
VITE_GEMINI_API_KEY=your_google_ai_key
```

### API Client Instance (`src/api/index.ts`)
We use a pre-configured Axios instance to handle common tasks:
- **Base URL**: Automatically prepended to all requests.
- **Interceptors**: 
  - **Request**: Automatically attaches the `Bearer {token}` from `localStorage` to all outgoing requests.
  - **Response**: Globally catches errors where the server accidentally returns HTML (404/500 pages) instead of JSON, preventing application crashes.

### Vite Proxy Configuration (`vite.config.ts`)
For local development, Vite is configured to proxy API requests to the CMS server. This avoids CORS issues during development.

```typescript
proxy: {
  '/api': {
    target: 'https://press.tawa.go.tz',
    changeOrigin: true,
    secure: false,
  },
  // ... other paths like /storage and /assets-media are also proxied
}
```

---

## 3. Standard Integration Workflow

When adding a new feature that requires data from the backend:

1.  **Define Route**: Add the endpoint in `backend/routes/api.php`.
2.  **Define Method**: Add the function in `frontend/src/api/index.ts`.
    ```typescript
    // Example
    getReserves: () => apiClient.get('reserves'),
    ```
3.  **Consume in Component**:
    ```typescript
    import api from '@/api';
    
    const [data, setData] = useState([]);
    useEffect(() => {
        api.getReserves().then(res => setData(res.data));
    }, []);
    ```

## 4. Media Asset Resolution
Images and videos stored on the server must be resolved through the `getFileUrl` / `resolveImage` utility in `src/api/index.ts`. This utility handles:
- Stripping legacy storage prefixes.
- Prepending the correct server domain.
- Handling local dev vs. production pathing.

> [!IMPORTANT]
> **CORS Issues**: If the frontend cannot reach the backend, double-check that the `FRONTEND_URL` in the backend's `.env` exactly matches the URL in your browser (including the port).
