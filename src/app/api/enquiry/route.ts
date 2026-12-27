import { NextResponse } from "next/server";
import { enquirySchema, buildWhatsAppLink } from "@/lib/validation";
import { CONTACT_EMAIL } from "@/lib/firm";

export const runtime = "nodejs";

/**
 * POST /api/enquiry
 *
 * Validates a website enquiry and returns a pre-filled WhatsApp deep link the
 * client can open in the same tap. Mail delivery is intentionally pluggable:
 * set RESEND_API_KEY in production and the handler forwards the enquiry by
 * email as well.
 */
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "form";
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { ok: false, error: "Please correct the highlighted fields.", fieldErrors },
      { status: 422 },
    );
  }

  const enquiry = parsed.data;
  const whatsappUrl = buildWhatsAppLink(enquiry);
  const emailSent = await deliverEmail(enquiry);

  return NextResponse.json({ ok: true, whatsappUrl, emailSent });
}

async function deliverEmail(enquiry: {
  name: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Israel Chambers Website <onboarding@resend.dev>",
        to: [CONTACT_EMAIL],
        reply_to: enquiry.email,
        subject: `Website enquiry: ${enquiry.reason}`,
        text: [
          `Name: ${enquiry.name}`,
          `Email: ${enquiry.email}`,
          `Phone: ${enquiry.phone}`,
          `Matter: ${enquiry.reason}`,
          ``,
          enquiry.message,
        ].join("\n"),
      }),
    });

    return response.ok;
  } catch {
    // Email delivery is best-effort; the WhatsApp fallback still reaches the firm.
    return false;
  }
}
