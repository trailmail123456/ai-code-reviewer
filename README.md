AI Code Review and Learning Assistant

A full-stack, production-ready SaaS application that provides real-time code reviews, bug detection, and optimization suggestions using Google Gemini. Features a clean UI with built-in code history tracking via MongoDB.

Features

AI-Powered Analysis: Instantly detects bugs, security issues, and performance bottlenecks in your code.
Premium UI/UX: A modern dark-mode aesthetic with glassmorphism built using Tailwind CSS.
Monaco Editor Integration: An authentic code input experience right in your browser.
Code History: Automatically saves your past reviews to a MongoDB database.
1-Click Restore: Seamlessly reload past code reviews and their AI analysis from your history.
Learning Focused: Explains the code behavior and suggests advanced topics to study.


Tech Stack

Frontend:
React (Vite)
Tailwind CSS
Monaco Editor
Lucide React
Axios

Backend:
Node.js and Express
MongoDB (Mongoose)
Google Generative AI SDK
Cors and Dotenv


Installation and Setup

1. Clone the repository
git clone https://github.com/trailmail123456/ai-code-reviewer.git
cd ai-code-reviewer

2. Backend Setup
Navigate to the backend directory and install dependencies:
cd backend
npm install

Create a .env file in the backend directory and add your API keys:
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=your_mongodb_connection_string

Start the backend server:
node server.js

3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies:
cd frontend
npm install

Start the Vite development server:
npm run dev

4. Open the App
Visit http://localhost:5173 in your browser to start reviewing code.


Contributing
Contributions, issues, and feature requests are welcome. Feel free to check the issues page.
