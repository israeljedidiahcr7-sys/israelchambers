import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/enquiry/route";

function buildRequest(body: unknown): Request {
  return new Request("http://localhost/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const validBody = {
  name: "Tunde Adeyemi",
  email: "tunde@example.com",
  phone: "08012345678",
  reason: "Legal retainer",
  message: "We need a monthly retainer for contract vetting across our Lagos office.",
  consent: true,
};

describe("POST /api/enquiry", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns a WhatsApp handoff link for a valid enquiry", async () => {
    vi.stubEnv("RESEND_API_KEY", "");

    const response = POST(buildRequest(validBody));
    await expect(response).toBeInstanceOf(Promise);

    const resolved = await response;
    const payload = (await resolved.json()) as { ok: boolean; whatsappUrl: string };

    expect(resolved.status).toBe(200);
    expect(payload.ok).toBe(true);
    expect(payload.whatsappUrl).toContain("wa.me/2348026811082");
    expect(payload.whatsappUrl).toContain("Tunde%20Adeyemi");
  });

  it("rejects a malformed body with a 422 and field errors", async () => {
    const resolved = await POST(
      buildRequest({ ...validBody, email: "not-an-email", message: "short" }),
    );
    const payload = (await resolved.json()) as {
      ok: boolean;
      fieldErrors: Record<string, string>;
    };

    expect(resolved.status).toBe(422);
    expect(payload.ok).toBe(false);
    expect(payload.fieldErrors.email).toBeTruthy();
    expect(payload.fieldErrors.message).toBeTruthy();
  });

  it("rejects an enquiry without confidentiality consent", async () => {
    const resolved = await POST(buildRequest({ ...validBody, consent: false }));

    expect(resolved.status).toBe(422);
  });

  it("returns 400 when the request body is not valid JSON", async () => {
    const malformed = new Request("http://localhost/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{not json at all",
    });

    const resolved = await POST(malformed);

    expect(resolved.status).toBe(400);
  });
});
