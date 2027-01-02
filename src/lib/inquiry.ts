import { SITE } from "@/data/site-data";

export const ENQUIRY_CONFIRMATION_PATH = "/contact/thank-you";
export const ENQUIRY_CONFIRMATION_COOKIE = "eea_enquiry_received";

export interface InquiryPayload {
  name: string;
  phone: string;
  email?: string;
  program?: string;
  message?: string;
}

export function buildInquiryWhatsappUrl(inquiry: InquiryPayload): string {
  const lines = [
    "Hello Evolve & Empower Academy,",
    "I would like to book a free consultation.",
    "",
    `Name: ${inquiry.name}`,
    `Phone: ${inquiry.phone}`,
  ];

  if (inquiry.email?.trim()) {
    lines.push(`Email: ${inquiry.email.trim()}`);
  }
  if (inquiry.program?.trim()) {
    lines.push(`Program: ${inquiry.program.trim()}`);
  }
  if (inquiry.message?.trim()) {
    lines.push(`Message: ${inquiry.message.trim()}`);
  }

  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
