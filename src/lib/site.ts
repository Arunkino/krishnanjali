export const SITE = {
  name: "Krishnanjali",
  academyName: "Krishnanjali Dance Academy",
  collectionsName: "Krishnanjali Dance Collections",
  tagline: "Where tradition takes form.",
  academyEstablished: 1993,
  academyRegNo: "830/TCR/2022",
  collectionsEstablished: "June 23, 2023",
  headquarters: "Kunnamkulam, Thrissur, Kerala",
  whatsappNumber: "+91XXXXXXXXXX",
  whatsappDisplay: "+91 XXXXX XXXXX",
} as const;

export const whatsappLink = (message?: string) => {
  const digits = SITE.whatsappNumber.replace(/[^\d]/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};
