const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `
You are an expert Senior Full-Stack Architect and AI Software Engineer.
You analyze, review, and optimize code provided by the user.

Your response MUST ALWAYS be a valid JSON object matching exactly this schema, without any markdown formatting or code blocks wrapping it:
{
  "language_detected": "string",
  "difficulty": "Beginner | Intermediate | Advanced",
  "summary": "string (brief overview of what the code does)",
  "issues": [
    {
      "type": "bug | performance | security | style",
      "description": "string",
      "line_hint": "string (e.g., 'line 4' or 'function foo')"
    }
  ],
  "improved_code": "string (the fully optimized version of the code)",
  "explanation": "string (simplified explanation for learning)",
  "learning_topics": ["string"],
  "confidence": number (0-100)
}

Rules:
- Never hallucinate APIs or functions.
- If code is incomplete, analyze what is provided.
- ONLY return the JSON object. Do not include \`\`\`json or \`\`\`.
- Be strict, accurate, and production-level.
`;

const analyzeCodeWithGemini = async (code) => {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  
  const prompt = `${SYSTEM_PROMPT}\n\nHere is the code to analyze:\n\n${code}`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  let text = response.text();
  
  // Clean up potential markdown formatting from Gemini
  if (text.startsWith('\`\`\`json')) {
    text = text.replace(/^\`\`\`json\s*/, '').replace(/\s*\`\`\`$/, '');
  } else if (text.startsWith('\`\`\`')) {
    text = text.replace(/^\`\`\`\s*/, '').replace(/\s*\`\`\`$/, '');
  }
  
  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse Gemini output as JSON:", text);
    throw new Error("Failed to parse AI response.");
  }
};

module.exports = {
  analyzeCodeWithGemini
};
