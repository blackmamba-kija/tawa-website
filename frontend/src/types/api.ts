export interface HomeSlider {
    id: number;
    image_path: string;
    title: string | null;
    subtitle: string | null;
    link: string | null;
    sort_order: number;
    is_active: boolean;
    type: 'image' | 'video' | 'youtube';
    youtube_url: string | null;
    video_path: string | null;
    created_at: string;
    updated_at: string;
}

export interface HomeAbout {
    id: number;
    title: string;
    content: string;
    image_1: string | null;
    image_1_slider: string[] | null;
    image_2: string | null;
    image_3: string | null;
    created_at: string;
    updated_at: string;
}

export interface Publication {
    id: number;
    title: string;
    category: string;
    file_path: string;
    thumbnail: string | null;
    description: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface MediaPhoto {
    id: number;
    title: string | null;
    image_path: string;
    gallery_category: string | null;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface HomeData {
    success: boolean;
    sliders: (HomeSlider & { destination?: any })[];
    about: HomeAbout;
    management: any[];
    board: any[];
    publications: Publication[];
    media: MediaPhoto[];
    announcements: any[];
    news: any[];
    featured_destinations: any[];
}

export interface ApiError {
    message: string;
    errors?: Record<string, string[]>;
}
