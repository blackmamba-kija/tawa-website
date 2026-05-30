import { useState, useEffect } from 'react';
import { api } from '@/api';
import { HomeData } from '@/types/api';

export const useHomeData = () => {
    const [data, setData] = useState<HomeData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await api.getHome();
                
                // Detailed debug info for production troubleshooting
                if (!response.data || typeof response.data !== 'object') {
                    console.error('Invalid API response format:', response.data);
                    throw new Error('API returned invalid data format (Possible HTML instead of JSON)');
                }

                if (response.data.success) {
                    setData(response.data);
                    setError(null);
                } else {
                    const apiData = response.data as any;
                    console.error('API Error Response:', apiData);
                    throw new Error(apiData.message || 'Failed to fetch home data');
                }
            } catch (err: any) {
                if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
                    // Axios errors provide more info in the 'response' property
                    const status = err.response?.status;
                    const errorMsg = err.response?.data?.message || err.message;
                    
                    console.error(`Error fetching home data [${status || 'No Status'}]:`, errorMsg, err);
                    setError(err instanceof Error ? err : new Error('An unknown error occurred'));
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => {
            controller.abort();
        };
    }, []);

    return { data, loading, error };
};
