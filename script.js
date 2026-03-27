// ============================================
// CONFIGURATION & STATE MANAGEMENT
// ============================================

const CONFIG = {
    ENGAGEMENT_THRESHOLD: 3,
    CAROUSEL_AUTO_ROTATE: 5000,
    API_ENDPOINT: 'https://gnstknzrg13gczrtgy3wkyjrmm.pc-rnd.c360a.salesforce.com/web/events/85a1df8a-6d5a-46f9-8ed6-198f806ecce0',
    USER_ID: '50c7d7894d516fc7', // Consistent across session
    SESSION_ID: null,
    DEVICE_ID: '50c7d7894d516fc7'
};

let appState = {
    currentSlide: 0,
    engagementCount: 0,
    clickedPackages: [],
    sessionId: generateSessionId(),
    carouselInterval: null
};

// Initialize session ID
CONFIG.SESSION_ID = appState.sessionId;

// ============================================
// UTILITY FUNCTIONS
// ============================================

function generateSessionId() {
    return '50c7d7894d516fc7'; // Using consistent ID as per requirements
}

function generateEventId() {
    // Generate UUID v4 format
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function getCurrentISOTimestamp() {
    return new Date().toISOString();
}

function logEvent(eventType, data) {
    console.log(`[${new Date().toISOString()}] ${eventType}:`, data);
}

// ============================================
// CAROUSEL FUNCTIONALITY
// ============================================

function initCarousel() {
    startAutoRotate();
    logEvent('CAROUSEL_INIT', { sessionId: appState.sessionId });
}

function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    slides[appState.currentSlide].classList.remove('active');
    dots[appState.currentSlide].classList.remove('active');

    appState.currentSlide += direction;

    if (appState.currentSlide >= slides.length) {
        appState.currentSlide = 0;
    } else if (appState.currentSlide < 0) {
        appState.currentSlide = slides.length - 1;
    }

    slides[appState.currentSlide].classList.add('active');
    dots[appState.currentSlide].classList.add('active');

    logEvent('CAROUSEL_SLIDE', {
        slideIndex: appState.currentSlide,
        direction: direction > 0 ? 'next' : 'prev'
    });

    resetAutoRotate();
}

function currentSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    slides[appState.currentSlide].classList.remove('active');
    dots[appState.currentSlide].classList.remove('active');

    appState.currentSlide = index;

    slides[appState.currentSlide].classList.add('active');
    dots[appState.currentSlide].classList.add('active');

    logEvent('CAROUSEL_DOT_CLICK', { slideIndex: index });
    resetAutoRotate();
}

function startAutoRotate() {
    appState.carouselInterval = setInterval(() => {
        moveCarousel(1);
    }, CONFIG.CAROUSEL_AUTO_ROTATE);
}

function resetAutoRotate() {
    clearInterval(appState.carouselInterval);
    startAutoRotate();
}

// ============================================
// ENGAGEMENT TRACKING WITH API INTEGRATION
// ============================================

async function sendEngagementEvent(tripData) {
    const eventPayload = {
        events: [{
            eventId: generateEventId(),
            dateTime: getCurrentISOTimestamp(),
            sessionId: CONFIG.SESSION_ID,
            deviceId: CONFIG.DEVICE_ID,
            interactionName: 'Booking',
            sourceUrl: null,
            sourceUrlReferrer: null,
            sourceChannel: null,
            sourcePageType: null,
            category: 'Engagement',
            eventType: 'travel_engagement',
            user_id: 'U1001',
            trip_id: tripData.trip_id,
            destination: tripData.destination,
            travel_type: tripData.travel_type,
            season: tripData.season,
            spend_tier: tripData.spend_tier,
            activities: tripData.activities,
            attractions: tripData.attractions,
            stay_duration_days: tripData.stay_duration_days
        }]
    };

    logEvent('ENGAGEMENT_EVENT_CREATED', eventPayload);

    // Base64 encode the payload
    const jsonString = JSON.stringify(eventPayload);
    const base64Payload = btoa(jsonString);

    logEvent('BASE64_ENCODED', {
        original: jsonString.substring(0, 100) + '...',
        encoded: base64Payload.substring(0, 100) + '...'
    });

    try {
        // Create form data
        const formData = new URLSearchParams();
        formData.append('event', base64Payload);

        // Send to API endpoint
        const response = await fetch(CONFIG.API_ENDPOINT, {
            method: 'POST',
            headers: {
                'accept': 'application/json, text/javascript, */*; q=0.01',
                'content-type': 'application/x-www-form-urlencoded',
                'origin': window.location.origin
            },
            body: formData.toString()
        });

        logEvent('API_RESPONSE', {
            status: response.status,
            statusText: response.statusText,
            ok: response.ok
        });

        if (response.ok) {
            const result = await response.text();
            logEvent('API_SUCCESS', { response: result });
            return true;
        } else {
            logEvent('API_ERROR', {
                status: response.status,
                statusText: response.statusText
            });
            return false;
        }
    } catch (error) {
        logEvent('API_NETWORK_ERROR', {
            error: error.message,
            stack: error.stack
        });
        // Continue to detail page even if API fails
        return false;
    }
}

// ============================================
// VACATION CARD INTERACTIONS
// ============================================

async function handleVacationClick(event) {
    const card = event.currentTarget;
    const packageId = card.dataset.packageId;
    const category = card.dataset.category;

    // Visual feedback
    card.classList.add('clicked');

    // Get trip data
    const tripData = TRIP_DATA[packageId];
    if (!tripData) {
        console.error('Trip data not found for:', packageId);
        return;
    }

    // Track click
    appState.engagementCount++;
    appState.clickedPackages.push({
        packageId,
        category,
        timestamp: Date.now()
    });

    logEvent('VACATION_CLICKED', {
        packageId,
        category,
        tripData,
        totalEngagements: appState.engagementCount
    });

    // Send engagement event to API (non-blocking)
    sendEngagementEvent(tripData).catch(err => {
        console.error('Failed to send engagement event:', err);
    });

    // Store trip data in sessionStorage for detail page
    sessionStorage.setItem('selectedTrip', JSON.stringify({
        packageId,
        tripData,
        engagementCount: appState.engagementCount
    }));

    // Navigate to detail page after brief delay
    setTimeout(() => {
        window.location.href = `detail.html?trip=${packageId}`;
    }, 300);
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    logEvent('APP_INIT', { sessionId: appState.sessionId });

    // Initialize carousel
    initCarousel();

    // Attach click handlers to vacation cards
    const vacationCards = document.querySelectorAll('.vacation-card');
    vacationCards.forEach(card => {
        card.addEventListener('click', handleVacationClick);
    });

    logEvent('EVENT_LISTENERS_ATTACHED', {
        cardCount: vacationCards.length
    });

    console.log('🎉 Dream Vacations Website Initialized!');
    console.log('📊 Click on vacation cards to track engagement');
    console.log('🌐 API Endpoint:', CONFIG.API_ENDPOINT);
    console.log('🔑 Session ID:', CONFIG.SESSION_ID);
    console.log('🔑 User ID:', CONFIG.USER_ID);
});
