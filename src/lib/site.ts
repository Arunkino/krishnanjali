export const SITE = {
  name: "Krishnanjali",
  academyName: "Krishnanjali Dance Academy",
  collectionsName: "Krishnanjali Dance Collections",
  tagline: "Where tradition takes form.",
  academyEstablished: 1993,
  academyRegNo: "830/TCR/2022",
  collectionsEstablished: "June 23, 2023",
  headquarters: "Kunnamkulam, Thrissur, Kerala",
  headquartersAddress:
    "Krishnanjali Mandir, Pottanikkad Road, near the Town Hall, Kunnamkulam, Thrissur, Kerala — PIN 680503",
  whatsappNumber: "+91XXXXXXXXXX",
  whatsappDisplay: "+91 XXXXX XXXXX",
  phone: "+91 XXXXX XXXXX",
  email: "krishnanjali1993@gmail.com",
  url: "https://krishnanjali.in",
  copyrightStartYear: 1993,
} as const;

export const SOCIAL = {
  instagram: "https://www.instagram.com/krishnanjali_official",
  youtube: "https://www.youtube.com/@krishnanjali",
  facebook: "https://www.facebook.com/krishnanjali",
} as const;

export const whatsappLink = (message?: string) => {
  // Strip only "+", whitespace and dashes — preserve X placeholders so the
  // URL matches the spec format `https://wa.me/91XXXXXXXXXX?text=...` until
  // the real number replaces SITE.whatsappNumber.
  const digits = SITE.whatsappNumber.replace(/[+\s-]/g, "");
  const base = `https://wa.me/${digits}`;
  const text = message ?? "Hi Krishnanjali";
  return `${base}?text=${encodeURIComponent(text)}`;
};
