import axios, { AxiosResponse } from 'axios';
import { HomeData, Publication, MediaPhoto, HomeAbout } from '@/types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    timeout: 15000, // 15 seconds timeout
});

// Add a request interceptor to include the Bearer token and debug URLs
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Detailed debug logging for API troubleshooting
        if (import.meta.env.DEV) {
            const fullUrl = `${config.baseURL || ''}${config.url}`;
            console.log(`[API Request] ${config.method?.toUpperCase()} ${fullUrl}`);
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to catch HTML-instead-of-JSON errors globally
apiClient.interceptors.response.use(
    (response) => {
        // If we expect JSON but get HTML, it's usually a routing/deployment error
        if (typeof response.data === 'string' && response.data.trim().startsWith('<!DOCTYPE')) {
            console.error('[API Error] Received HTML instead of JSON. This often means the API route was not found and redirected to index.html.');
            console.info('[API Details] URL:', response.config.url);
            return Promise.reject(new Error('API returned HTML instead of JSON. Please check server routing configuration.'));
        }
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const api = {
    // Auth
    login: (email: string, password: string) => 
        apiClient.post('login', { email, password }),
    logout: () => apiClient.post('logout'),
    getUser: () => apiClient.get('user'),

    // About Page
    getAboutPage: (): Promise<AxiosResponse<any>> => apiClient.get('about-page'),
    updateAboutPage: (data: FormData) => apiClient.post('about-page/update', data),
    
    // Board Members
    addBoardMember: (data: FormData) => apiClient.post('about-page/board/add', data),
    deleteBoardMember: (id: number) => apiClient.delete(`about-page/board/${id}`),
    
    // Management Members
    addManagementMember: (data: FormData) => apiClient.post('about-page/management/add', data),
    deleteManagementMember: (id: number) => apiClient.delete(`about-page/management/${id}`),

    // Home content (Sliders, etc)
    getHome: (): Promise<AxiosResponse<HomeData>> => apiClient.get('home'),

    // Destinations
    getDestinations: (): Promise<AxiosResponse<any[]>> => apiClient.get('destinations'),
    getDestination: (slug: string): Promise<AxiosResponse<any>> => apiClient.get(`destinations/${slug}`),

    // Zones
    getZones: (): Promise<AxiosResponse<any[]>> => apiClient.get('zones'),
    getZone: (slug: string): Promise<AxiosResponse<any>> => apiClient.get(`zones/${slug}`),

    // News
    getNews: (destinationId?: number): Promise<AxiosResponse<any[]>> =>
        apiClient.get('news', { params: { destination_id: destinationId } }),
    getLatestNews: (): Promise<AxiosResponse<any[]>> => apiClient.get('news/latest'),
    getNewsArticle: (slug: string): Promise<AxiosResponse<any>> => apiClient.get(`news/${slug}`),

    // Announcements
    getAnnouncements: (): Promise<AxiosResponse<any[]>> => apiClient.get('announcements'),
    getAnnouncementDetail: (id: string | number): Promise<AxiosResponse<any>> => apiClient.get(`announcements/${id}`),

    // Media
    getFeaturedMedia: (): Promise<AxiosResponse<any[]>> => apiClient.get('media/featured'),
    getGallery: (): Promise<AxiosResponse<MediaPhoto[]>> => apiClient.get('media/gallery'),
    getVideos: (): Promise<AxiosResponse<any[]>> => apiClient.get('media/videos'),

    // Pages
    getPage: (slug: string): Promise<AxiosResponse<any>> => apiClient.get(`pages/${slug}`),
    // Publications
    getPublications: (category?: string): Promise<AxiosResponse<any[]>> => 
        apiClient.get('publications', { params: { category } }),
    createPublication: (data: FormData) => apiClient.post('publications', data),
    deletePublication: (id: number) => apiClient.delete(`publications/${id}`),
    // Dashboard
    getDashboardStats: () => apiClient.get('dashboard-stats'),
    // Navbar Settings
    getNavbarSettings: () => apiClient.get('navbar-settings'),
    updateNavbarSettings: (data: FormData) => apiClient.post('navbar-settings/update', data),

    // User Management
    getUsers: () => apiClient.get('users'),
    createUser: (data: any) => apiClient.post('users', data),
    updateUser: (id: number, data: any) => apiClient.put(`users/${id}`, data),
    toggleUserStatus: (id: number) => apiClient.patch(`users/${id}/toggle`),
    deleteUser: (id: number) => apiClient.delete(`users/${id}`),

    // Search
    search: (query: string): Promise<AxiosResponse<any>> => 
        apiClient.get('search', { params: { q: query } }),

    // Testimonials
    getTestimonials: (): Promise<AxiosResponse<any[]>> => apiClient.get('testimonials'),
    submitTestimonial: (data: any) => apiClient.post('testimonials', data),

    // Investments & Tourism
    getInvestments: (): Promise<AxiosResponse<any[]>> => apiClient.get('investments'),
    getTourism: (): Promise<AxiosResponse<any[]>> => apiClient.get('tourism'),
    getCalculatorRates: (): Promise<AxiosResponse<any>> => apiClient.get('calculator-rates'),
};
export const getFileUrl = (path: string | null | undefined) => {
    // Detailed debug logging for API troubleshooting
    if (import.meta.env.DEV && path && !path.startsWith('http')) {
        // console.log(`[File System] Resolving Path: ${path}`);
    }

    if (!path) return '';
    if (path.startsWith('http')) return path;
    
    // Static frontend images shouldn't be proxied
    const normalizedPath = path.startsWith('/') ? path : '/' + path;
    if (normalizedPath.startsWith('/images/')) {
        return normalizedPath;
    }
    // Handle cases where the backend may have already prepended /assets-media/ to a static path
    if (normalizedPath.startsWith('/assets-media/images/')) {
        return normalizedPath.replace('/assets-media/', '/');
    }
    
    // In production we use relative paths (proxied by the web server) to avoid CORS issues.
    let baseUrl = (import.meta.env.VITE_API_MEDIA_URL || '').trim().replace(/\/$/, '');
    
    // Aggressively clean the base URL
    while (baseUrl.endsWith('/storage') || baseUrl.endsWith('/assets-media') || baseUrl.endsWith('/public')) {
        baseUrl = baseUrl.replace(/\/(storage|assets-media|public)$/, '');
    }
    
    // Clean the path
    let clean = path.trim();
    
    // Domain stripping for known domains
    const KNOWN_DOMAINS = [
        'https://tawa.kija',
        'http://tawa.kija',
        'https://tawa.kija.co.tz',
        'http://tawa.kija.co.tz',
        'https://cms.kija.co.tz',
        'http://cms.kija.co.tz',
    ];

    if (clean.startsWith('http')) {
        for (const domain of KNOWN_DOMAINS) {
            if (clean.includes(domain)) {
                clean = clean.replace(/^https?:\/\/[^\/]+/, '');
                break;
            }
        }
    }

    clean = clean
        .replace(/^\/?(storage\/|assets-media\/|public\/)+/g, '')
        .replace(/^\/+/, '');
    
    // Handle static frontend images
    if (clean.startsWith('images/')) {
        return `/${clean}`;
    }
    
    const separator = baseUrl ? '/' : '';
    const finalUrl = `${baseUrl}${separator}assets-media/${clean}`;
    
    if (import.meta.env.DEV) {
        console.log(`[File System] Resolved: ${finalUrl}`);
    }
    return finalUrl;
};

export const resolveImage = getFileUrl;

export default api;

