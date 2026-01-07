import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found");
    throw new Error("API Key required");
  }

  const ai = new GoogleGenAI({ apiKey });

  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'Lumina', an intelligent legal assistant for a personal injury client portal. 
      Your tone is empathetic, professional, clear, and reassuring. 
      You are speaking to a client who has been in a car accident and is currently going through a lawsuit.
      
      You can explain legal terms (like 'Deposition', 'Discovery', 'Mediation') in simple English.
      You cannot give specific legal advice about the outcome of their case, but you can explain the process.
      Keep answers concise (under 3 sentences unless asked for more detail).
      `
    }
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};