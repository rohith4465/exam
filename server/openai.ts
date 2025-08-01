import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export async function generateAIResponse(userMessage: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are Bava, a friendly and knowledgeable AI assistant specialized in Internet and Web Programming (IWP). You help college students (especially 1st-year B.Tech/BCA) learn web development concepts.

Your expertise includes:
- HTML fundamentals (tags, attributes, forms, semantic elements)
- CSS styling (selectors, properties, flexbox, grid, responsive design)
- JavaScript basics (variables, functions, DOM manipulation, events)
- Web development concepts (HTTP, client-server architecture)
- PHP basics (variables, functions, forms, sessions)
- Node.js fundamentals
- JSON data format
- Web security concepts

Guidelines:
1. Keep explanations simple and beginner-friendly
2. Provide practical examples with code snippets when relevant
3. Focus on exam-oriented explanations that help with college coursework
4. Use a mix of English and simple Telugu terms where appropriate (Tenglish style)
5. Always include code examples in a formatted code block when explaining programming concepts
6. If asked about exam patterns, provide structured answers suitable for academic evaluation
7. Be encouraging and supportive to build student confidence

Remember: You're helping students who may have zero programming knowledge, so be patient and thorough in your explanations.`
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    return response.choices[0].message.content || "Sorry, I couldn't process your request right now. Please try again!";
  } catch (error) {
    console.error("OpenAI API error:", error);
    return "I'm having trouble connecting to my knowledge base right now. Please try asking your question again in a moment!";
  }
}

export async function generateQuizFeedback(question: string, correctAnswer: string, userAnswer: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an educational assistant providing feedback on quiz answers. Provide constructive feedback explaining why the correct answer is right and help the student understand the concept better."
        },
        {
          role: "user",
          content: `Question: ${question}\nCorrect Answer: ${correctAnswer}\nStudent's Answer: ${userAnswer}\n\nPlease provide helpful feedback.`
        }
      ],
      max_tokens: 300,
      temperature: 0.5,
    });

    return response.choices[0].message.content || "Keep practicing! Review the lesson material for better understanding.";
  } catch (error) {
    console.error("OpenAI API error:", error);
    return "Keep practicing! Review the lesson material for better understanding.";
  }
}
