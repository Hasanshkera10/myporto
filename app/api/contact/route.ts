import { contactSchema } from "@/lib/contact-schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { ok: false, message: "Please check the form fields and try again." },
        { status: 400 },
      );
    }

    if (result.data.website) {
      return NextResponse.json({ ok: true });
    }

    console.info("New portfolio inquiry", {
      name: result.data.name,
      email: result.data.email,
      company: result.data.company,
      budget: result.data.budget,
      message: result.data.message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "The inquiry could not be sent right now." },
      { status: 500 },
    );
  }
}
