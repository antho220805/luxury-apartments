import { useEffect, useState } from 'react';
import type { Apartment } from '../types/Apartment'

interface UseApartmentsResult{
    apartments: Apartment[];
    loading: boolean;
    error: string | null;
}

export function useApartments(): UseApartmentsResult {
    const [apartments, setApartments] = useState<Apartment[]>([]);
    const [loading, setLoading]= useState<boolean>(true);
    const [error, setError]= useState<string | null>(null);

    useEffect(() => {
        const loadApartments = async () => {
            try {
                const response = await fetch('/data/Apartments.json');

                if (!response.ok) {
                    throw new Error('Respuesta no valida al servidor');
                    
                }

                const data = (await response.json()) as Apartment[];
                setApartments(data);
            } catch  {
                setError('No se pudieron cargar los apartamentos');
            } finally {
                setLoading(false);
            }
        };

        loadApartments();
    }, []);

    return {apartments, loading, error};
}

