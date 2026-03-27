# Dream Vacations - Travel Engagement Platform

A modern vacation booking website with engagement tracking and analytics integration.

## Features

- 🎠 **Hero Carousel** - Auto-rotating banner with vacation recommendations
- 🏖️ **15 Vacation Packages** - Across 5 categories (Family, Luxury, Adventure, Cultural, Wellness)
- 📊 **Engagement Tracking** - Real-time user interaction tracking with API integration
- 🎯 **Product Detail Pages** - Comprehensive trip information and booking options
- 🔄 **Dynamic Recommendations** - Personalized suggestions based on user behavior

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express
- **Analytics**: Custom engagement tracking with Salesforce Data Cloud integration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vacation-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser:
```
http://localhost:3000
```

## Project Structure

```
vacation-website/
├── index.html          # Main landing page
├── detail.html         # Trip detail page
├── server.js           # Express server
├── script.js           # Main JavaScript logic
├── detail.js           # Detail page logic
├── tripData.js         # Vacation package metadata
├── styles.css          # Styling
├── package.json        # Dependencies
└── .claude/            # Claude Code settings
```

## API Integration

The application sends engagement events to Salesforce Data Cloud via the Web SDK pattern:

**Endpoint**: `https://gnstknzrg13gczrtgy3wkyjrmm.pc-rnd.c360a.salesforce.com/web/events/85a1df8a-6d5a-46f9-8ed6-198f806ecce0`

**Event Payload** (Base64 encoded):
```json
{
  "events": [{
    "eventId": "uuid-v4",
    "dateTime": "ISO-8601-timestamp",
    "sessionId": "50c7d7894d516fc7",
    "deviceId": "50c7d7894d516fc7",
    "interactionName": "Booking",
    "category": "Engagement",
    "eventType": "travel_engagement",
    "user_id": "U1001",
    "trip_id": "T_XXX_XX",
    "destination": "Location",
    "travel_type": "Family|Luxury|Adventure|Cultural|Wellness",
    "season": "Summer|Winter|Spring|Fall",
    "spend_tier": "Tier 1-5",
    "activities": "Activity Type",
    "attractions": "Key Attractions",
    "stay_duration_days": 5-12
  }]
}
```

## Vacation Categories

1. **Family** - Kid-friendly resorts, theme parks, nature exploration
2. **Luxury** - Premium experiences, private villas, fine dining
3. **Adventure** - Trekking, safaris, scuba diving
4. **Cultural** - Heritage tours, culinary experiences, museums
5. **Wellness** - Spa retreats, yoga, relaxation

## Development

### Adding New Trips

Edit `tripData.js` and add a new entry with the following structure:

```javascript
'trip-id': {
    title: 'Trip Title',
    description: 'Brief description',
    price: '$X,XXX',
    duration: 'X Days',
    icon: '🏖️',
    gradient: 'linear-gradient(...)',
    trip_id: 'T_XXX_XX',
    destination: 'City, Country',
    travel_type: 'Family|Luxury|...',
    season: 'Summer|Winter|...',
    spend_tier: 'Tier X',
    activities: 'Main Activities',
    attractions: 'Key Attractions',
    stay_duration_days: X,
    highlights: [...]
}
```

## License

MIT

## Author

Built with Claude Code
