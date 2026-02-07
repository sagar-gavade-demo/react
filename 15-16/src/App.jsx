import { useRef, useState, useCallback } from 'react';

import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import AvailablePlaces from './components/AvailablePlaces.jsx';
import { updateUserPlaces, fetchUserPlaces } from './http.js'
import Error from './components/Error.jsx';

import { useFetch } from './hooks/useFetch.js'

function App() {
  const selectedPlace = useRef();

  const [modalIsOpen, setModalIsOpen] = useState(false);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  const {
    places: userPlaces,
    error,
    setPlaces: setUserPlaces,
    isFetching
  } = useFetch(fetchUserPlaces, []);

  async function handleSelectPlace(selectedPlace) {
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });

    try {
      await updateUserPlaces([...userPlaces, selectedPlace]);

    } catch (error) {
      setUserPlaces(userPlaces);
      setError({
        message: error.message || 'Failed to select place. Please try again.'
      });

    }
  }

  function handleCloseError() {
    setError(null);
  }

  const handleRemovePlace = useCallback(async function handleRemovePlace() {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
    );

    try {
      await updateUserPlaces(userPlaces.filter((place) => place.id !== selectedPlace.current.id));

    } catch (error) {
      setUserPlaces(userPlaces);
      setError({
        message: error.message || 'Failed to reomve place. Please try again.'
      });

    }

    setModalIsOpen(false);
  }, [userPlaces]);

  return (
    <>
      <Modal open={error} onClose={handleCloseError}>
        {
          error &&
          <Error
            title='Error'
            message={error.message}
            onConfirm={handleCloseError}
          />
        }
      </Modal>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText="Select the places you would like to visit below."
          places={userPlaces}
          isLoading={isFetching}
          loadingText='Fetching user places...'
          onSelectPlace={handleStartRemovePlace}
        />

        <AvailablePlaces
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
