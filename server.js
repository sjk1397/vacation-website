const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ============================================
// API ENDPOINT PLACEHOLDERS
// ============================================

// Engagement tracking endpoint
app.post('/api/engagement', (req, res) => {
    const { sessionId, eventName, eventData, timestamp, engagementCount } = req.body;

    // Log the engagement event
    console.log('📊 Engagement Event Received:', {
        sessionId,
        eventName,
        eventData,
        timestamp,
        engagementCount
    });

    // TODO: Implement actual tracking logic
    // - Store in database
    // - Send to analytics platform
    // - Update user profile
    // - Trigger real-time analytics

    // Send response
    res.json({
        success: true,
        eventId: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        message: 'Engagement tracked successfully',
        receivedAt: new Date().toISOString()
    });
});

// Recommendations endpoint
app.post('/api/recommendations', (req, res) => {
    const { sessionId, clickedCategory, clickHistory, engagementCount } = req.body;

    // Log the recommendation request
    console.log('🎯 Recommendations Request:', {
        sessionId,
        clickedCategory,
        clickHistory,
        engagementCount
    });

    // TODO: Implement recommendation engine
    // - Analyze user behavior
    // - Apply ML model for personalization
    // - Fetch from recommendation service
    // - A/B test different recommendation strategies

    // Generate mock recommendations based on category
    const recommendations = generateRecommendations(clickedCategory, engagementCount);

    // Send response
    res.json({
        success: true,
        recommendations,
        generatedAt: new Date().toISOString(),
        sessionId
    });
});

// Helper function to generate recommendations
function generateRecommendations(category, engagementLevel) {
    const recommendationMap = {
        family: [
            {
                title: 'Family Beach Paradise',
                description: 'Based on your interest in family trips',
                confidence: 0.95,
                reason: 'Popular with similar users'
            },
            {
                title: 'Kid-Friendly Resort Special',
                description: 'Perfect for your family adventure',
                confidence: 0.88,
                reason: 'High engagement pattern match'
            },
            {
                title: 'Educational Family Tour',
                description: 'Learning meets fun!',
                confidence: 0.82,
                reason: 'Trending in your category'
            }
        ],
        adult: [
            {
                title: 'Romantic Sunset Cruise',
                description: 'Based on your adult vacation interest',
                confidence: 0.92,
                reason: 'Perfect for couples'
            },
            {
                title: 'Luxury Spa Experience',
                description: 'Indulge in relaxation',
                confidence: 0.87,
                reason: 'Highly rated by similar users'
            },
            {
                title: 'Fine Dining Tour',
                description: 'Culinary excellence awaits',
                confidence: 0.79,
                reason: 'Complementary to your interests'
            }
        ],
        adventure: [
            {
                title: 'Extreme Sports Package',
                description: 'Based on your adventurous spirit',
                confidence: 0.94,
                reason: 'Matches your activity level'
            },
            {
                title: 'Mountain Climbing Expedition',
                description: 'Challenge yourself!',
                confidence: 0.89,
                reason: 'High thrill-seeker score'
            },
            {
                title: 'White Water Rafting',
                description: 'Thrill seeker special',
                confidence: 0.85,
                reason: 'Adventure enthusiasts love this'
            }
        ],
        cultural: [
            {
                title: 'Museum Hopping Tour',
                description: 'Based on your cultural interests',
                confidence: 0.91,
                reason: 'Cultural affinity detected'
            },
            {
                title: 'Historical Sites Exploration',
                description: 'Walk through history',
                confidence: 0.86,
                reason: 'Top rated cultural experience'
            },
            {
                title: 'Art Gallery Weekend',
                description: 'Immerse in culture',
                confidence: 0.83,
                reason: 'Artistic preferences aligned'
            }
        ],
        relaxation: [
            {
                title: 'Meditation Retreat',
                description: 'Based on your relaxation preference',
                confidence: 0.93,
                reason: 'Wellness focus identified'
            },
            {
                title: 'Hot Springs Escape',
                description: 'Ultimate tranquility',
                confidence: 0.88,
                reason: 'Perfect for decompression'
            },
            {
                title: 'Beachside Yoga',
                description: 'Find your zen',
                confidence: 0.84,
                reason: 'Mind-body balance preference'
            }
        ]
    };

    // Adjust recommendations based on engagement level
    let recs = recommendationMap[category] || recommendationMap.family;

    // Add engagement-based boost
    if (engagementLevel > 2) {
        recs = recs.map(rec => ({
            ...rec,
            confidence: Math.min(rec.confidence + 0.05, 0.99),
            description: `🔥 ${rec.description} (Highly recommended!)`
        }));
    }

    return recs;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: 'Dream Vacations API',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log('\n🌴 ========================================');
    console.log('   Dream Vacations Website is LIVE!');
    console.log('🌴 ========================================\n');
    console.log(`🌐 Open your browser: http://localhost:${PORT}`);
    console.log(`📡 API Endpoints:`);
    console.log(`   - POST http://localhost:${PORT}/api/engagement`);
    console.log(`   - POST http://localhost:${PORT}/api/recommendations`);
    console.log(`   - GET  http://localhost:${PORT}/api/health`);
    console.log('\n💡 Features:');
    console.log('   ✅ Hero carousel with auto-rotation');
    console.log('   ✅ 15+ vacation packages across 5 categories');
    console.log('   ✅ Engagement tracking (Web SDK pattern)');
    console.log('   ✅ Dynamic recommendations based on clicks');
    console.log('   ✅ Auto-refresh after 3 engagements');
    console.log('\n📝 Next Steps:');
    console.log('   1. Click on vacation cards to track engagement');
    console.log('   2. Watch carousel update with recommendations');
    console.log('   3. After 3 clicks, page refresh will trigger');
    console.log('   4. Check console for engagement logs');
    console.log('\n🔧 API Integration:');
    console.log('   - Engagement tracking endpoint is ready');
    console.log('   - Recommendations endpoint is ready');
    console.log('   - See script.js for Web SDK implementation');
    console.log('\n========================================\n');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down Dream Vacations server...');
    process.exit(0);
});
