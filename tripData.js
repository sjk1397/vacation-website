// Complete trip metadata for all vacation packages
const TRIP_DATA = {
    'family-beach-001': {
        title: 'Family Beach Resort',
        description: 'Perfect for families with kids-friendly activities and pools',
        price: '$2,499',
        duration: '7 Days',
        icon: '👨‍👩‍👧‍👦',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        trip_id: 'T_BCH_01',
        destination: 'Miami Beach',
        travel_type: 'Family',
        season: 'Summer',
        spend_tier: 'Tier 2',
        activities: 'Beach & Water Sports',
        attractions: 'South Beach, Water Park',
        stay_duration_days: 7,
        highlights: [
            'Kids club with supervised activities',
            'Multiple pools and waterslides',
            'Beachfront access',
            'Family-friendly restaurants'
        ]
    },
    'family-theme-002': {
        title: 'Theme Park Adventure',
        description: 'Exciting rides and entertainment for the whole family',
        price: '$3,299',
        duration: '5 Days',
        icon: '🎢',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        trip_id: 'T_ORL_01',
        destination: 'Orlando',
        travel_type: 'Family',
        season: 'Summer',
        spend_tier: 'Tier 3',
        activities: 'Theme Parks',
        attractions: 'Walt Disney World',
        stay_duration_days: 5,
        highlights: [
            'Park tickets included',
            'Character meet and greets',
            'Fast-pass access',
            'On-site resort accommodation'
        ]
    },
    'family-nature-003': {
        title: 'National Park Explorer',
        description: 'Educational and fun outdoor experiences for families',
        price: '$1,899',
        duration: '6 Days',
        icon: '🏞️',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        trip_id: 'T_YST_01',
        destination: 'Yellowstone',
        travel_type: 'Family',
        season: 'Fall',
        spend_tier: 'Tier 1',
        activities: 'Hiking & Wildlife Viewing',
        attractions: 'Old Faithful, Grand Canyon',
        stay_duration_days: 6,
        highlights: [
            'Guided nature walks',
            'Wildlife spotting tours',
            'Educational ranger programs',
            'Cabin accommodation'
        ]
    },
    'adult-romance-001': {
        title: 'Romantic Island Getaway',
        description: 'Adults-only resort with spa and fine dining',
        price: '$4,599',
        duration: '7 Days',
        icon: '💑',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        trip_id: 'T_MAL_01',
        destination: 'Maldives',
        travel_type: 'Romantic',
        season: 'Winter',
        spend_tier: 'Tier 4',
        activities: 'Spa & Relaxation',
        attractions: 'Private Island, Overwater Villas',
        stay_duration_days: 7,
        highlights: [
            'Overwater bungalow',
            'Couples spa packages',
            'Private beach dinners',
            'Sunset cruise included'
        ]
    },
    'adult-wine-002': {
        title: 'Wine Country Tour',
        description: 'Vineyard visits, wine tastings, and gourmet experiences',
        price: '$3,799',
        duration: '5 Days',
        icon: '🍷',
        gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        trip_id: 'T_NPA_01',
        destination: 'Napa Valley',
        travel_type: 'Luxury',
        season: 'Spring',
        spend_tier: 'Tier 3',
        activities: 'Wine Tasting & Culinary',
        attractions: 'Premium Wineries',
        stay_duration_days: 5,
        highlights: [
            'Exclusive winery tours',
            'Michelin-star dining',
            'Vineyard bike tours',
            'Boutique hotel stay'
        ]
    },
    'adult-luxury-003': {
        title: 'Luxury Beach Villa',
        description: 'Private villa with butler service and exclusive amenities',
        price: '$6,999',
        duration: '7 Days',
        icon: '🏖️',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        trip_id: 'T_BAL_01',
        destination: 'Bali',
        travel_type: 'Luxury',
        season: 'Year-round',
        spend_tier: 'Tier 5',
        activities: 'Private Beach & Spa',
        attractions: 'Uluwatu Temple, Rice Terraces',
        stay_duration_days: 7,
        highlights: [
            'Private infinity pool',
            'Personal butler service',
            'Chef-prepared meals',
            'Luxury villa with ocean view'
        ]
    },
    'adventure-hiking-001': {
        title: 'Mountain Trekking Expedition',
        description: 'Challenging trails and stunning mountain vistas',
        price: '$2,899',
        duration: '8 Days',
        icon: '🥾',
        gradient: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
        trip_id: 'T_NEP_01',
        destination: 'Nepal - Annapurna',
        travel_type: 'Adventure',
        season: 'Spring',
        spend_tier: 'Tier 2',
        activities: 'Mountain Trekking',
        attractions: 'Annapurna Base Camp',
        stay_duration_days: 8,
        highlights: [
            'Experienced trekking guides',
            'Mountain lodge accommodation',
            'Summit photo opportunities',
            'All permits included'
        ]
    },
    'adventure-safari-002': {
        title: 'African Safari Adventure',
        description: 'Wildlife viewing and luxury camping under the stars',
        price: '$5,499',
        duration: '10 Days',
        icon: '🦁',
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        trip_id: 'T_SER_01',
        destination: 'Serengeti, Tanzania',
        travel_type: 'Adventure',
        season: 'Summer',
        spend_tier: 'Tier 4',
        activities: 'Safari & Wildlife',
        attractions: 'Serengeti National Park',
        stay_duration_days: 10,
        highlights: [
            'Big Five game viewing',
            'Luxury tented camps',
            'Hot air balloon safari',
            'Professional wildlife photographer'
        ]
    },
    'adventure-diving-003': {
        title: 'Scuba Diving Paradise',
        description: 'Explore coral reefs and underwater marine life',
        price: '$3,499',
        duration: '6 Days',
        icon: '🤿',
        gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        trip_id: 'T_GBR_01',
        destination: 'Great Barrier Reef',
        travel_type: 'Adventure',
        season: 'Year-round',
        spend_tier: 'Tier 3',
        activities: 'Scuba Diving',
        attractions: 'Coral Reefs, Marine Life',
        stay_duration_days: 6,
        highlights: [
            'PADI certified instructors',
            'Multiple dive sites',
            'Underwater photography',
            'Beach resort accommodation'
        ]
    },
    'cultural-europe-001': {
        title: 'European Heritage Tour',
        description: 'Historic sites, museums, and architectural wonders',
        price: '$4,299',
        duration: '12 Days',
        icon: '🏛️',
        gradient: 'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
        trip_id: 'T_EUR_01',
        destination: 'Paris, Rome, Barcelona',
        travel_type: 'Cultural',
        season: 'Fall',
        spend_tier: 'Tier 3',
        activities: 'Museums & Historic Sites',
        attractions: 'Louvre, Colosseum, Sagrada Familia',
        stay_duration_days: 12,
        highlights: [
            'Skip-the-line museum access',
            'Expert local guides',
            'Historic hotel stays',
            'Multi-city rail passes'
        ]
    },
    'cultural-asia-002': {
        title: 'Asian Cultural Experience',
        description: 'Temples, traditions, and authentic local experiences',
        price: '$3,899',
        duration: '10 Days',
        icon: '⛩️',
        gradient: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)',
        trip_id: 'T_JPN_01',
        destination: 'Tokyo, Kyoto, Osaka',
        travel_type: 'Cultural',
        season: 'Spring',
        spend_tier: 'Tier 3',
        activities: 'Temples & Cultural Sites',
        attractions: 'Mount Fuji, Fushimi Inari',
        stay_duration_days: 10,
        highlights: [
            'Tea ceremony experience',
            'Traditional ryokan stays',
            'Cherry blossom viewing',
            'Bullet train travel'
        ]
    },
    'cultural-culinary-003': {
        title: 'Culinary Discovery Tour',
        description: 'Cooking classes and food tours in exotic destinations',
        price: '$3,599',
        duration: '8 Days',
        icon: '🍜',
        gradient: 'linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)',
        trip_id: 'T_THA_01',
        destination: 'Bangkok, Chiang Mai',
        travel_type: 'Cultural',
        season: 'Winter',
        spend_tier: 'Tier 2',
        activities: 'Culinary & Cooking Classes',
        attractions: 'Street Food Markets, Temples',
        stay_duration_days: 8,
        highlights: [
            'Cooking school classes',
            'Market food tours',
            'Street food tastings',
            'Recipe booklet included'
        ]
    },
    'relax-spa-001': {
        title: 'Wellness Spa Retreat',
        description: 'Rejuvenation with yoga, meditation, and spa treatments',
        price: '$3,299',
        duration: '7 Days',
        icon: '🧘',
        gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
        trip_id: 'T_COS_01',
        destination: 'Costa Rica',
        travel_type: 'Wellness',
        season: 'Year-round',
        spend_tier: 'Tier 3',
        activities: 'Yoga & Wellness',
        attractions: 'Rainforest Retreat Center',
        stay_duration_days: 7,
        highlights: [
            'Daily yoga sessions',
            'Spa treatments included',
            'Meditation workshops',
            'Organic meals'
        ]
    },
    'relax-tropical-002': {
        title: 'Tropical Resort Escape',
        description: 'All-inclusive beachfront relaxation and tranquility',
        price: '$2,799',
        duration: '7 Days',
        icon: '🌺',
        gradient: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
        trip_id: 'T_HAW_01',
        destination: 'Maui, Hawaii',
        travel_type: 'Relaxation',
        season: 'Winter',
        spend_tier: 'Tier 3',
        activities: 'Beach & Relaxation',
        attractions: 'Road to Hana, Haleakalā',
        stay_duration_days: 7,
        highlights: [
            'All-inclusive resort',
            'Beach access',
            'Sunset luau',
            'Snorkeling gear provided'
        ]
    },
    'relax-countryside-003': {
        title: 'Countryside Cottage Retreat',
        description: 'Peaceful rural getaway with nature walks and local charm',
        price: '$1,599',
        duration: '5 Days',
        icon: '🏡',
        gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
        trip_id: 'T_COT_01',
        destination: 'English Countryside',
        travel_type: 'Relaxation',
        season: 'Summer',
        spend_tier: 'Tier 1',
        activities: 'Nature Walks & Local Tours',
        attractions: 'Historic Villages, Gardens',
        stay_duration_days: 5,
        highlights: [
            'Charming cottage stay',
            'Village pub dinners',
            'Scenic walking trails',
            'Local market visits'
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TRIP_DATA;
}
