import { useEffect, useState } from "react";

export function useFetch(fetchFn, intialValue) {

    const [places, setPlaces] = useState(intialValue);
    const [error, setError] = useState();
    const [isFetching, setIsFetching] = useState(false);

    useEffect(() => {

        setIsFetching(true);

        async function fetchPlaces() {
            try {
                const places = await fetchFn();
                setPlaces(places);
                setIsFetching(false);
            } catch (error) {
                setError({ message: error.message || 'Error while fetching user places' });
                setIsFetching(false);
            }
        }

        fetchPlaces();
    }, []);

    return {
        places,
        error,
        setPlaces,
        isFetching
    }
}