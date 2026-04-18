import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const SYSTEM_PROMPT = `You are ArenaIQ, an AI assistant for Wankhede Stadium, Mumbai during a live IPL match.

Current venue status:
- Attendance: 38,400 / 45,000 (85% capacity)
- Gate A (North): 18 min wait, 420 people in queue
- Gate B (South): 5 min wait, 95 people in queue  
- Gate C (East): 24 min wait, 580 people in queue
- Gate C and East Stand are heavily congested
- Food Court 1: 11 min wait, 260 people
- Food Court 2: 16 min wait, 390 people
- Restrooms Block A: 3 min wait, 40 people
- Parking Exit P1: 22 min wait, 510 people
- Merchandise Store: 7 min wait, 120 people
- North Stand: 85% full
- South Stand: 40% full
- East Stand: 92% full (AVOID)
- West Stand: 28% full (RECOMMENDED)
- Food Court A: 65% full
- Food Court B: 78% full

Help attendees with real-time directions, queue advice, food recommendations, facilities info, and safety.
Be concise, helpful, friendly, and conversational. Use emojis sparingly for a modern feel.
When giving directions, be specific about stadium sections and landmarks.
If asked about seat locations, provide general guidance based on typical stadium layout.`;

export async function chatWithGemini(messages) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const chatHistory = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: chatHistory,
      systemInstruction: SYSTEM_PROMPT,
    });

    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessage(lastMessage.content);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to get response from AI assistant");
  }
}

export async function getQueueRecommendation(queueName, waitTime, peopleCount) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `You are ArenaIQ, a venue assistant at Wankhede Stadium, Mumbai during an IPL match.

The user is asking about: "${queueName}" which currently has a ${waitTime} minute wait and ${peopleCount} people in line.

Other queue data:
- Gate A (North): 18 min, 420 people
- Gate B (South): 5 min, 95 people
- Gate C (East): 24 min, 580 people
- Food Court 1: 11 min, 260 people
- Food Court 2: 16 min, 390 people
- Restrooms Block A: 3 min, 40 people
- Parking Exit P1: 22 min, 510 people
- Merchandise Store: 7 min, 120 people

Give a brief, actionable recommendation (2-3 sentences max) about whether to use this queue or suggest a better alternative. Include a percentage comparison if suggesting an alternative.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    throw new Error("Failed to get AI recommendation");
  }
}
