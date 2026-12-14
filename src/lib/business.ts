export const BUSINESS = {
  name: "ZENTAR DIGITAL",
  phoneDisplay: "+91 97204 86743",
  phoneHref: "tel:+919720486743",
  email: "zentardigital@gmail.com",
  emailHref: "mailto:zentardigital@gmail.com",
  whatsappBase: "https://wa.me/919720486743",
  whatsappUrl: "https://wa.me/919720486743?s=t",
  address: "Vijaynagar, Etawah, Uttar Pradesh, India",
  hours: "Mon - Sat: 9:30 AM - 7:30 PM IST",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}`;
}
