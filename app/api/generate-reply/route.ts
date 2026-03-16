import { NextRequest, NextResponse } from "next/server";
import { generateReply } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { address, price, inspection, agentName, agency, message } = body;

    // Basic validation
    if (!message || message.trim() === "") {
      return NextResponse.json(
        { error: "Buyer enquiry message is required." },
        { status: 400 }
      );
    }

    const reply = await generateReply({
      address,
      price,
      inspection,
      agentName,
      agency,
      message,
    });

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error("Error generating reply:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";

    return NextResponse.json(
      { error: `Failed to generate reply: ${message}` },
      { status: 500 }
    );
  }
}
