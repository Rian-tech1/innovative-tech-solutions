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

// Founder Social Media Links
export const FOUNDER_SOCIAL = {
  twitter: "@Full_Stack_DR",
  twitterUrl: "https://twitter.com/Full_Stack_DR",
  instagram: "https://www.instagram.com/alshawea_rian",
  facebook: "https://www.facebook.com/rayaanalshowea",
  facebookPage: "https://www.facebook.com/share/16CBWydnkP/",
  telegram: "https://t.me/programeeeee",
  linkedin: "https://linkedin.com/in/rayanalshawai",
  github: "https://github.com/Rian-tech1/Rian_tech1",
  pinterest: "https://pin.it/1s7a3o38Y",
  quora: "https://ar.quora.com/profile/Rayaan-Alshowea",
};

// Company Social Media Links
export const COMPANY_SOCIAL = {
  instagram: "https://www.instagram.com/innovativetech",
  facebook: "https://www.facebook.com/innovativetechsolutions",
  telegram: "https://t.me/programeeeee",
  twitter: "https://twitter.com/innovativetech",
  linkedin: "https://linkedin.com/company/innovativetech",
  github: "https://github.com/Rian-tech1/Rian_tech1",
  pinterest: "https://pin.it/1s7a3o38Y",
  quora: "https://ar.quora.com/profile/Rayaan-Alshowea",
  youtube: "https://youtube.com/@innovativetech",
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
