# 🚀 AI Code Review & Learning Assistant

A full-stack, production-ready SaaS application that provides real-time, AI-powered code reviews, bug detection, and optimization suggestions using Google's Gemini 2.5 Flash API. Features a stunning, glassmorphic UI with built-in code history tracking via MongoDB.

## ✨ Features

- **🧠 AI-Powered Analysis**: Instantly detects bugs, security issues, and performance bottlenecks in your code.
- **🎨 Premium UI/UX**: A beautiful, modern dark-mode aesthetic with glassmorphism built using Tailwind CSS v4.
- **📝 Monaco Editor Integration**: An authentic, IDE-like code input experience right in your browser.
- **💾 Code History**: Automatically saves your past reviews to a MongoDB database.
- **⚡ 1-Click Restore**: Seamlessly reload past code reviews and their AI analysis from your history.
- **🎓 Learning Focused**: Explains the code behavior and suggests advanced topics to study.

---

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- Tailwind CSS v4
- Monaco Editor (`@monaco-editor/react`)
- Lucide React (Icons)
- Axios

**Backend:**
- Node.js & Express
- MongoDB (Mongoose)
- Google Generative AI SDK (`@google/generative-ai`)
- Cors & Dotenv

---

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/trailmail123456/ai-code-reviewer.git
cd ai-code-reviewer
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory and add your API keys:
```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=your_mongodb_connection_string
```
*(Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey) and a free database from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)).*

Start the backend server:
```bash
node server.js
```

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```

### 4. Open the App
Visit `http://localhost:5173` in your browser to start reviewing code!

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
