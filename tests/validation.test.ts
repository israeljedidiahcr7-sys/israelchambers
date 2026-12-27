import { describe, expect, it } from "vitest";
import {
  enquirySchema,
  toWhatsAppMessage,
  buildWhatsAppLink,
  ENQUIRY_REASONS,
  type Enquiry,
} from "@/lib/validation";

const validEnquiry: Enquiry = {
  name: "Adaeze Okafor",
  email: "adaeze@example.com",
  phone: "+234 803 000 0000",
  reason: "Land title verification",
  message: "I am buying a plot in Lekki and want the title verified before payment.",
  consent: true,
};

describe("enquirySchema", () => {
  it("accepts a complete, valid enquiry", () => {
    const result = enquirySchema.safeParse(validEnquiry);
    expect(result.success).toBe(true);
  });

  it("normalises the email address to lowercase", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      email: "Adaeze@Example.COM",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("adaeze@example.com");
    }
  });

  it("rejects a missing name", () => {
    const result = enquirySchema.safeParse({ ...validEnquiry, name: "A" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a malformed phone number", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      phone: "call me maybe",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an unlisted matter type", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      reason: "Something entirely different",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a message that is too short to be useful", () => {
    const result = enquirySchema.safeParse({ ...validEnquiry, message: "too short" });
    expect(result.success).toBe(false);
  });

  it("rejects an enquiry where confidentiality consent is not given", () => {
    const result = enquirySchema.safeParse({ ...validEnquiry, consent: false });
    expect(result.success).toBe(false);
  });

  it("accepts every reason exposed in the form", () => {
    for (const reason of ENQUIRY_REASONS) {
      const result = enquirySchema.safeParse({ ...validEnquiry, reason });
      expect(result.success, reason).toBe(true);
    }
  });
});

describe("toWhatsAppMessage", () => {
  it("includes every field the firm needs to respond", () => {
    const message = toWhatsAppMessage(validEnquiry);

    expect(message).toContain(validEnquiry.name);
    expect(message).toContain(validEnquiry.email);
    expect(message).toContain(validEnquiry.phone);
    expect(message).toContain(validEnquiry.reason);
    expect(message).toContain(validEnquiry.message);
  });
});

describe("buildWhatsAppLink", () => {
  it("targets the firm's own WhatsApp number", () => {
    const link = buildWhatsAppLink(validEnquiry);
    expect(link).toContain("wa.me/2348026811082");
  });

  it("encodes the message so line breaks survive the URL", () => {
    const link = buildWhatsAppLink(validEnquiry);
    const encoded = encodeURIComponent(toWhatsAppMessage(validEnquiry));

    expect(link).toBe(`https://wa.me/2348026811082?text=${encoded}`);
  });
});
