import { useEffect, useState } from 'react';
import { apiGet, apiPost, apiPut, apiDelete } from '../../lib/api';

export function useResource<T>(url: string, deps: any[] = []) {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        apiGet<T[]>(url)
            .then((response) => {
                if (mounted) setData(Array.isArray(response) ? response : []);
            })
            .catch((err) => {
                if (mounted) setError(err?.response?.data?.message || 'Request failed');
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, deps);

    return { data, loading, error, refetch: () => apiGet<T[]>(url).then((response) => setData(Array.isArray(response) ? response : [])) };
}

export async function createResource<T>(url: string, payload: Partial<T>) {
    return apiPost<T>(url, payload);
}

export async function updateResource<T>(url: string, id: string, payload: Partial<T>) {
    return apiPut<T>(`${url}/${id}`, payload);
}

export async function removeResource(url: string, id: string) {
    return apiDelete(url, id);
}
