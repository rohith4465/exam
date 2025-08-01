import { GoogleGenAI } from "@google/genai";

// Initialize Gemini AI with API key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateAIResponse(message: string): Promise<string> {
  try {
    const systemPrompt = `You are "Bava", an expert web programming tutor specializing in Internet and Web Programming (IWP) for college students. You help students learn HTML, CSS, JavaScript, DOM manipulation, PHP, and Node.js.

Guidelines:
- Provide clear, educational explanations suitable for 1st-year B.Tech/BCA students
- Support both English and Telugu languages (respond in the language used by the student)
- Focus on practical examples and code snippets when helpful
- Be encouraging and patient with beginners
- When explaining concepts, relate them to real-world web development scenarios
- Keep responses concise but comprehensive

Student question: ${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
    });

    return response.text || "I'm sorry, I couldn't process your question right now. Please try asking again.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I'm having trouble connecting to the AI service. Please try again later.";
  }
}

export async function generateQuizQuestions(topic: string, difficulty: string, count: number = 5) {
  try {
    const prompt = `Generate ${count} multiple choice questions about "${topic}" for ${difficulty} level web programming students. 

Format as JSON:
{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Brief explanation of the correct answer"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
      },
      contents: prompt,
    });

    const result = JSON.parse(response.text || "{}");
    return result.questions || [];
  } catch (error) {
    console.error("Error generating quiz questions:", error);
    return [];
  }
}

export async function analyzeCode(code: string, language: string): Promise<string> {
  try {
    const prompt = `Analyze this ${language} code and provide feedback for a beginner student:

Code:
\`\`\`${language}
${code}
\`\`\`

Please provide:
1. What the code does
2. Any issues or improvements
3. Learning points for beginners
4. Best practices suggestions

Keep the response educational and encouraging.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "Unable to analyze the code at this time.";
  } catch (error) {
    console.error("Code analysis error:", error);
    return "Error analyzing code. Please try again.";
  }
}