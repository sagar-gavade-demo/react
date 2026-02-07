export async function fetchAvailablePlaces() {
    const response = await fetch('http://localhost:3000/places');

    if (!response.ok) {
        throw new Error('Error fetching data');
    }

    const resData = await response.json();
    return resData.places;
}


export async function fetchUserPlaces() {
    const response = await fetch('http://localhost:3000/user-places');

    if (!response.ok) {
        throw new Error('Error fetching data');
    }

    const resData = await response.json();
    return resData.places;
}

export async function updateUserPlaces(places) {
    const response = await fetch('http://localhost:3000/user-places', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ places }),
    });

    if (!response.ok) {
        throw new Error('Error updating places');
    }


    const resData = response.json();
    return resData.message;
}
