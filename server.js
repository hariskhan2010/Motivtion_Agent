const express = require('express');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Load environment variables
dotenv.config();

// Check if API key is set before proceeding
if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.error("GEMINI_API_KEY is not set in the environment variables.");
    console.error("Please add your Gemini API key to the .env file.");
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('.')); // Serve static files from root
app.use(express.json()); // Parse JSON bodies

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// API endpoint to get motivation based on mood
app.post('/api/motivate', async (req, res) => {
    try {
        const { mood } = req.body;
        
        if (!mood) {
            return res.status(400).json({ error: 'Mood is required' });
        }

        // Get the generative model (Gemini 2.5 Flash)
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // Create a prompt for the AI based on the mood
        const prompt = `Generate a short, uplifting, and personalized motivational message for someone who is feeling ${mood}. Keep the message under 100 words and make it encouraging and positive.`;

        // Generate content using the model
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const message = response.text();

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
});