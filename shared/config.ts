// Company Configuration
export const COMPANY_CONFIG = {
  name: "حلول تقنية مبتكرة",
  nameEn: "Innovative Tech Solutions",
  email: "rayaanalshowea6@gmail.com",
  whatsappNumbers: [
    "+967772078082",
    "+967776866747",
    "+967773843901",
  ],
  location: {
    lat: 15.3694,
    lng: 44.2044,
    address: "Sana'a, Yemen",
  },
};

// Color Palette
export const COLORS = {
  primary: "#1855EA", // Royal Blue
  primaryDark: "#1943C8", // Dark Blue
  primaryLight: "#9AB2EB", // Light Blue
  background: "#F9FAFB", // Off White
  text: "#39404D", // Dark Slate Gray
  success: "#10B981",
  error: "#EF4444",
  warning: "#F59E0B",
  info: "#3B82F6",
};

// WhatsApp URLs
export const getWhatsAppUrl = (phoneNumber: string, message?: string) => {
  const cleanNumber = phoneNumber.replace(/\D/g, "");
  const encodedMessage = message ? `&text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${cleanNumber}?${encodedMessage}`;
};

// Email
export const getEmailLink = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.append("subject", subject);
  if (body) params.append("body", body);
  return `mailto:${COMPANY_CONFIG.email}?${params.toString()}`;
};
