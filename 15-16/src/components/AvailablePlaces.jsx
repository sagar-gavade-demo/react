import Places from './Places.jsx';
import Error from './Error.jsx';
import { useState, useEffect } from 'react';
import { sortPlacesByDistance } from '../loc.js';
import { fetchAvailablePlaces } from '../http.js';
import { useFetch } from '../hooks/useFetch.js';

export default function AvailablePlaces({ onSelectPlace }) {

  async function fetchSortedPlaces() {
    const places = await fetchAvailablePlaces();

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition((position) => {
        const sortedPlaces = sortPlacesByDistance(places, position.coords.latitude, position.coords.longitude);

        resolve(sortedPlaces);
      });

    });
  }

  const {
    places: availablePlaces,
    error,
    setPlaces: setAvailablePlaces,
    isFetching
  } = useFetch(fetchSortedPlaces, []);

  if (error) {
    return <Error title='Error handling' message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText='Fetching places data...'
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
