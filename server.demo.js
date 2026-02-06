const express = require('express');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('.')); // Serve static files from root
app.use(express.json()); // Parse JSON bodies

// Mock function to simulate Gemini API response
function getMockMotivationalMessage(mood) {
    const messages = {
        happy: [
            "Your happiness is contagious! Keep spreading that joy to others around you.",
            "Happiness is the key to a fulfilling life. Enjoy this wonderful feeling!",
            "Your positive energy will attract amazing things to you. Embrace it!"
        ],
        sad: [
            "Remember, it's okay to feel sad sometimes. Tomorrow is a new day with new possibilities.",
            "Even during difficult times, you are stronger than you realize. Take it one day at a time.",
            "This feeling is temporary. Be gentle with yourself and know that brighter days are coming."
        ],
        anxious: [
            "Take a deep breath. You have overcome challenges before and can do it again.",
            "Focus on the present moment. You don't have to solve everything right now.",
            "Your anxiety doesn't define you. You are capable and resilient, even when it feels hard."
        ],
        excited: [
            "Channel that excitement into action! Great things happen when enthusiasm meets effort.",
            "Your energy is inspiring! Use this momentum to tackle something meaningful.",
            "Enjoy this feeling of anticipation. It's a sign you're moving toward something great!"
        ],
        tired: [
            "Rest is not laziness; it's necessary for your well-being. Give yourself permission to recharge.",
            "You've been working hard. Honor your body's need for rest and recovery.",
            "Tiredness is temporary. Take care of yourself so you can shine again tomorrow."
        ],
        angry: [
            "Your feelings are valid, but don't let anger drive your decisions. Take time to cool down.",
            "Channel this energy into something productive. You have the power to transform frustration.",
            "It's okay to feel angry. Remember to address the situation with a calm mind later."
        ],
        confused: [
            "Confusion is just a step toward clarity. Trust the process of figuring things out.",
            "Not knowing is the first step to learning. Be patient with yourself as you find answers.",
            "Every expert was once a beginner. It's okay not to have all the answers right now."
        ],
        motivated: [
            "Harness this energy and turn it into action. You're on the right track!",
            "This motivation is powerful. Use it to make progress on something meaningful.",
            "Your drive is impressive! Channel it toward achieving your goals."
        ],
        lonely: [
            "Remember, loneliness is temporary. Reach out to someone who cares about you.",
            "You matter to people, even if you don't feel it right now. Connection is always possible.",
            "This feeling doesn't reflect your worth. You deserve love and connection."
        ],
        grateful: [
            "Gratitude transforms ordinary moments into blessings. Keep that thankful heart!",
            "Your appreciation for life's gifts will attract more reasons to be grateful.",
            "A grateful mindset brings peace and attracts positivity. Keep focusing on the good!"
        ]
    };
    
    const moodMessages = messages[mood] || ["Every emotion is valid and serves a purpose in our journey."];
    return moodMessages[Math.floor(Math.random() * moodMessages.length)];
}

// API endpoint to get motivation based on mood
app.post('/api/motivate', async (req, res) => {
    try {
        const { mood } = req.body;
        
        if (!mood) {
            return res.status(400).json({ error: 'Mood is required' });
        }

        // In a real implementation, this would call the Gemini API
        // For now, we'll use our mock function
        const message = getMockMotivationalMessage(mood);

        // Send the generated message back to the client
        res.json({ message: message });
    } catch (error) {
        console.error('Error generating motivation:', error);
        res.status(500).json({ error: 'Failed to generate motivation' });
    }
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Motivation Agent server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to use the application`);
    console.log('');
    console.log('Note: This is a demo version using mock responses.');
    console.log('To use the real Gemini API, add your API key to the .env file and uncomment the real implementation.');
});