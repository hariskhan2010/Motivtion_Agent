# Motivation Agent

A web-based motivation agent that provides personalized motivational messages based on your mood using the Google Gemini 2.5 Flash LLM.

## Features

- Select from various moods to receive personalized motivation
- Clean, responsive web interface
- Powered by Google's advanced Gemini AI technology
- Easy setup and configuration

## Prerequisites

- Node.js (version 14 or higher)
- A Google Gemini API key

## Setup Instructions

1. Clone or download this repository to your local machine
2. Navigate to the project directory in your terminal
3. Install the required dependencies:

```bash
npm install
```

4. Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/)
5. Rename the `.env.example` file to `.env` (or create a new `.env` file) and add your API key:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

6. Start the server:

```bash
npm start
```

7. Open your browser and go to `http://localhost:3000`

## Usage

1. Select your current mood from the dropdown menu
2. Click the "Get Motivation" button
3. Receive a personalized motivational message tailored to your mood

## Project Structure

- `index.html` - Main HTML file containing the user interface
- `styles.css` - Styling for the web interface
- `script.js` - Client-side JavaScript for user interactions
- `server.js` - Node.js server with API endpoints
- `package.json` - Project dependencies and scripts
- `.env` - Environment variables (not included in version control for security)

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Node.js
- Express.js
- Google Generative AI SDK (@google/generative-ai)
- Gemini 2.5 Flash model

## Security Note

Never commit your API key to version control. The `.env` file should be in `.gitignore` to prevent accidental exposure.

## Troubleshooting

- If you get an error about the API key, make sure you've added your actual Gemini API key to the `.env` file
- If the server won't start, ensure all dependencies are installed with `npm install`
- Check the browser console and server logs for specific error messages

## License

This project is open source and available under the MIT License.