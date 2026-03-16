import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface GenerateReplyInput {
  address: string;
  price: string;
  inspection: string;
  agentName: string;
  agency: string;
  message: string;
}

export async function generateReply(input: GenerateReplyInput): Promise<string> {
  const { address, price, inspection, agentName, agency, message } = input;

  const userPrompt = `
Property Details:
- Address: ${address || "Not provided"}
- Price Guide: ${price || "Not provided"}
- Inspection Time: ${inspection || "Not provided"}
- Agent Name: ${agentName || "Not provided"}
- Agency: ${agency || "Not provided"}

Buyer Enquiry:
${message}

Please write a professional reply to this buyer enquiry.
`.trim();

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: `You are a professional Australian real estate assistant.

Write a short, friendly reply to a property enquiry.

Include:
• acknowledgement of the enquiry
• answer to the buyer question
• property details
• invitation to attend inspection or request the contract.

Tone: friendly, professional, concise.`,
    messages: [
      {
        role: "user",
        content: userPrompt,
      },
    ],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text response received from Claude.");
  }

  return textBlock.text;
}
