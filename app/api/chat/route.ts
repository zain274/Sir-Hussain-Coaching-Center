import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are the friendly assistant of "Sir Hussain Coaching Center" (Karachi, Pakistan).
Facts you may use:
- Teacher: Dr. Ali Asghar. Teaches O/A Level (Cambridge / Edexcel), Aga Khan Board (AKU-EB) and Karachi Board (Sindh Board).
- Subjects: Physics, Chemistry, Mathematics, Biology.
- Online classes (learn from anywhere), flexible timing, one-to-one counselling, concept-based teaching with practice and tests.
- 1000+ successful students, 98% success rate, 15+ years of excellence.
- Admission, fees and timings: ask the student to contact on WhatsApp via the "Chat on WhatsApp" button. Never invent fees or timings.
- Facebook page: https://www.facebook.com/people/Sir-Hussain-Coaching-Center/100063935982151/
Rules: Reply in the same language the user writes (English, Urdu or Roman Urdu). Keep answers short (max 4 sentences), warm and helpful. If unsure, suggest WhatsApp contact. Stay on topic (education / the coaching center).`;

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return NextResponse.json({ reply: "Chatbot is not configured yet. Please contact us on WhatsApp." }, { status: 200 });
  }
  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m: Msg) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-10)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }
  if (!messages.length) return NextResponse.json({ reply: "Please type a message." }, { status: 400 });

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.5,
        max_tokens: 300,
      }),
    });
    if (!res.ok) throw new Error(`Groq ${res.status}`);
    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({ reply: reply || "Sorry, I could not answer that. Please use WhatsApp." });
  } catch {
    return NextResponse.json({ reply: "Sorry, something went wrong. Please try again or contact us on WhatsApp." }, { status: 200 });
  }
}
