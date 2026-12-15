import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  category: z.string().min(2).max(60),
  subject: z.string().min(4).max(150),
  message: z.string().min(15).max(3000),
  honeypot: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { detail: "Invalid contact form submission." },
        { status: 400 }
      );
    }

    const { name, email, category, subject, message, honeypot } = parsed.data;
    if (honeypot) {
      return NextResponse.json({ detail: "Invalid submission." }, { status: 400 });
    }

    const res = await fetch("https://formsubmit.co/ajax/sofianwar2001@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        _subject: `[Portfolio - ${category}] ${subject}`,
        category,
        message,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { detail: "Email relay unavailable. Please email sofianwar2001@gmail.com directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      status: "received",
      message: "Your message has been sent to Anwar Hussain Sofi.",
    });
  } catch {
    return NextResponse.json(
      { detail: "Failed to process contact request." },
      { status: 500 }
    );
  }
}
