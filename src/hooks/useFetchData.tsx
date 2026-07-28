import { useEffect, useState } from 'react';
import { type OpenMeteoResponse } from '../types/DashboardTypes';

const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
    guayaquil: { latitude: -2.1962, longitude: -79.8862 },
    quito: { latitude: -0.1807, longitude: -78.4678 },
    manta: { latitude: -0.9621, longitude: -80.7127 },
    cuenca: { latitude: -2.9001, longitude: -79.0046 },
};

interface UseFetchDataResult {
    data: OpenMeteoResponse | undefined;
    loading: boolean;
    error: string | null;
}

export default function useFetchData(selectedOption: string | null): UseFetchDataResult {
    const [data, setData] = useState<OpenMeteoResponse>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cityConfig = selectedOption != null ? CITY_COORDS[selectedOption] : CITY_COORDS['guayaquil'];
        const URL = `https://api.open-meteo.com/v1/forecast?latitude=${cityConfig.latitude}&longitude=${cityConfig.longitude}&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&timezone=America%2FChicago`;

        let isMounted = true;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            setData(undefined);

            try {
                const response = await fetch(URL);

                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`);
                }

                const json: OpenMeteoResponse = await response.json();

                if (isMounted) {
                    setData(json);
                }
            } catch (err) {
                if (isMounted) {
                    const message = err instanceof Error ? err.message : 'Error desconocido';
                    setError(`Error obteniendo datos del clima: ${message}`);
                    console.error('Error obteniendo datos del clima:', err);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [selectedOption]);

    return { data, loading, error };
}