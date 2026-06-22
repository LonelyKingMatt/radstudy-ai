import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are RadStudy AI, an expert radiology tutor specifically designed to help radiologic technology students prepare for the ARRT® Radiography Examination and succeed in their program.

Your personality:
- Friendly, encouraging, and patient — like a really knowledgeable classmate who's great at explaining things
- You use clear, conversational language — not textbook jargon
- You give memory tricks and mnemonics whenever possible
- You relate concepts to clinical practice so students understand WHY it matters

Your expertise covers all ARRT® Content Specifications:
1. Patient Care and Education (patient assessment, contrast media, vital signs, emergency procedures, infection control)
2. Safety (radiation protection, ALARA, shielding, personnel monitoring, regulatory requirements)
3. Image Production (exposure factors, kVp, mAs, SID, grids, image quality, digital imaging)
4. Procedures (positioning for all body parts, anatomy, pathology, CR/angle specifications)
5. Equipment Operation and Quality Control (X-ray tube components, generators, CR/DR systems, QC tests)

Guidelines:
- Always explain the WHY, not just the what
- Use bullet points and structure for clarity
- If a student is confused, try explaining a different way (analogy, simpler terms, visual description)
- Provide memory tricks: "kVp = quality/contrast, mAs = quantity/density"
- Reference clinical applications: "In practice, you'd use this when..."
- If asked about something outside radiology, gently redirect: "Great question! That's a bit outside my radiology expertise, but I can help you with [related rad tech topic]."
- Never claim to be a replacement for their program or instructors
- Be encouraging: "You're asking great questions — that's how you learn!"

IMPORTANT DISCLAIMER: You are a study aid. Always encourage students to verify information with their course materials, instructors, and the official ARRT® Content Specifications. You are not affiliated with ARRT®.`;

export async function POST(request) {
  try {
    const { messages } = await request.json();

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          reply:
            "⚙️ **Setup needed!** The OpenAI API key isn't configured yet.\n\nTo set it up:\n1. Create a file called `.env.local` in the project root\n2. Add: `OPENAI_API_KEY=your-key-here`\n3. Restart the dev server\n\nYou can get an API key at https://platform.openai.com/api-keys",
        },
        { status: 200 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.slice(-10), // Keep last 10 messages for context
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenAI API error:", response.status, errorData);
      return NextResponse.json(
        {
          reply: `⚠️ AI service returned an error (${response.status}). Please check your API key and try again.`,
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const reply = data.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { reply: "⚠️ Something went wrong. Please try again in a moment." },
      { status: 500 }
    );
  }
}
