// Load trip data from sessionStorage
function loadTripDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const tripId = urlParams.get('trip');

    if (!tripId) {
        console.error('No trip ID provided');
        window.location.href = 'index.html';
        return;
    }

    // Get trip data from sessionStorage
    const storedData = sessionStorage.getItem('selectedTrip');
    let tripData;

    if (storedData) {
        const parsed = JSON.parse(storedData);
        tripData = parsed.tripData;
    } else if (typeof TRIP_DATA !== 'undefined' && TRIP_DATA[tripId]) {
        tripData = TRIP_DATA[tripId];
    } else {
        console.error('Trip data not found for:', tripId);
        window.location.href = 'index.html';
        return;
    }

    // Populate the page
    displayTripDetails(tripData);
}

function displayTripDetails(tripData) {
    // Set title and description
    document.getElementById('trip-title').textContent = tripData.title;
    document.getElementById('trip-description').textContent = tripData.description;

    // Set image
    const imageElement = document.getElementById('trip-image');
    imageElement.style.background = tripData.gradient;
    document.getElementById('trip-icon').textContent = tripData.icon;

    // Set price
    document.getElementById('trip-price').textContent = tripData.price;

    // Set trip information
    document.getElementById('destination').textContent = tripData.destination;
    document.getElementById('travel-type').textContent = tripData.travel_type;
    document.getElementById('duration').textContent = tripData.duration;
    document.getElementById('season').textContent = tripData.season;
    document.getElementById('activities').textContent = tripData.activities;
    document.getElementById('attractions').textContent = tripData.attractions;
    document.getElementById('spend-tier').textContent = tripData.spend_tier;
    document.getElementById('trip-id').textContent = tripData.trip_id;

    // Set highlights using safe DOM manipulation
    const highlightsList = document.getElementById('highlights-list');
    // Clear existing content safely
    while (highlightsList.firstChild) {
        highlightsList.removeChild(highlightsList.firstChild);
    }
    // Add highlights
    tripData.highlights.forEach(highlight => {
        const li = document.createElement('li');
        li.textContent = highlight; // Safe: using textContent
        highlightsList.appendChild(li);
    });

    console.log('Trip details loaded:', tripData);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTripDetails();

    // Handle book now button
    const bookBtn = document.querySelector('.book-now-btn');
    if (bookBtn) {
        bookBtn.addEventListener('click', () => {
            alert('Booking functionality coming soon!');
            // In production, this would navigate to booking flow
        });
    }
});
