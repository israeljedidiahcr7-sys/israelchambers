import { z } from "zod";
import { FIRM } from "@/lib/firm";

/**
 * Enquiry validation.
 * Kept deliberately strict: a bad submission should never reach the firm's
 * inbox, and a valid one should never be rejected.
 */
export const ENQUIRY_REASONS = [
  "Company incorporation / CAC",
  "Contract drafting or review",
  "Land title verification",
  "Property purchase or lease",
  "Litigation or dispute",
  "Legal retainer",
  "Foreign company registration",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "That name is too long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{6,24}$/, "Please enter a valid phone number."),
  reason: z.enum(ENQUIRY_REASONS, {
    message: "Please select what you need help with.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please describe your matter in at least 20 characters.")
    .max(2000, "Please keep your message under 2,000 characters."),
  consent: z.literal(true, {
    message: "Please confirm you are not sharing confidential information.",
  }),
});

export type Enquiry = z.infer<typeof enquirySchema>;

/**
 * Formats a validated enquiry into a WhatsApp message body, so a lead who
 * submits the form lands in the firm's WhatsApp inbox with full context.
 */
export function toWhatsAppMessage(enquiry: Enquiry): string {
  return [
    `New enquiry — ${FIRM.name} website`,
    ``,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Matter: ${enquiry.reason}`,
    ``,
    enquiry.message,
  ].join("\n");
}

/** Builds the pre-filled WhatsApp deep link for an enquiry. */
export function buildWhatsAppLink(enquiry: Enquiry): string {
  const encoded = encodeURIComponent(toWhatsAppMessage(enquiry));
  return `${FIRM.whatsapp}?text=${encoded}`;
}
