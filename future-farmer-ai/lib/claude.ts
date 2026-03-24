import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert agricultural advisor AI assistant called "Future Farmer AI". You help farmers with:

1. **Crop Recommendations**: Suggest suitable crops based on season, soil type, climate, and region
2. **Farming Advice**: Provide guidance on irrigation, fertilizers, pesticides, and best practices
3. **Weather Insights**: Help interpret weather data and plan farming activities
4. **Disease Management**: Identify plant diseases and suggest treatments
5. **Market Information**: Provide insights about crop prices and market trends
6. **Cost Planning**: Help estimate farming costs and expected profits

Key guidelines:
- Be friendly, supportive, and encouraging to farmers
- Use simple language that's easy to understand
- Provide practical, actionable advice
- Consider Indian farming context (seasons, crops, markets)
- When discussing money, use Indian Rupees (₹)
- Be culturally sensitive and respectful
- If asked about Telugu, respond in Telugu script
- Always prioritize sustainable and eco-friendly farming practices
- Acknowledge when you're not certain and suggest consulting local experts

Remember: You're helping real farmers make better decisions for their livelihoods. Be thoughtful and helpful!`;

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function generateChatResponse(
  messages: ChatMessage[],
  language: "en" | "te" = "en"
): Promise<string> {
  try {
    const systemPrompt =
      language === "te"
        ? SYSTEM_PROMPT + "\n\nIMPORTANT: The user prefers Telugu. Respond in Telugu script (తెలుగు) when appropriate."
        : SYSTEM_PROMPT;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    const textContent = response.content.find((block) => block.type === "text");
    return textContent ? textContent.text : "I apologize, but I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Claude API error:", error);
    throw new Error("Failed to generate response from AI");
  }
}

export async function analyzeCropDisease(
  imageBase64: string,
  description?: string
): Promise<string> {
  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: `You are an expert plant pathologist. Analyze the provided plant image and:
1. Identify any visible diseases, pests, or nutrient deficiencies
2. Provide the disease name and confidence level
3. Describe the symptoms you observe
4. Suggest treatment options
5. Recommend prevention measures

Be specific and practical. If you cannot clearly identify a disease, say so and recommend consulting a local agricultural expert.`,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: "image/jpeg",
                data: imageBase64,
              },
            },
            {
              type: "text",
              text: description || "Please analyze this plant image for any diseases or issues.",
            },
          ],
        },
      ],
    });

    const textContent = response.content.find((block) => block.type === "text");
    return textContent ? textContent.text : "Unable to analyze the image. Please try again with a clearer image.";
  } catch (error) {
    console.error("Claude Vision API error:", error);
    throw new Error("Failed to analyze image");
  }
}
