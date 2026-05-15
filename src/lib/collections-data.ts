export type CostumeFormSlug =
  | "bharathanatyam"
  | "mohiniyattam"
  | "kuchipudi"
  | "kerala-nadanam"
  | "semi-classical"
  | "oppana"
  | "thiruvathira"
  | "margam-kali"
  | "fancy";

export const costumeFormFilters: { value: CostumeFormSlug; label: string }[] = [
  { value: "bharathanatyam", label: "Bharathanatyam" },
  { value: "mohiniyattam", label: "Mohiniyattam" },
  { value: "kuchipudi", label: "Kuchipudi" },
  { value: "kerala-nadanam", label: "Kerala Nadanam" },
  { value: "semi-classical", label: "Semi-classical" },
  { value: "oppana", label: "Oppana" },
  { value: "thiruvathira", label: "Thiruvathira" },
  { value: "margam-kali", label: "Margam Kali" },
  { value: "fancy", label: "Fancy" },
];

export type Costume = {
  id: string;
  name: string;
  form: CostumeFormSlug;
  description: string;
  details: string;
  customStitching?: boolean;
  rentalAvailable?: boolean;
  imageSrc?: string;
};

export const costumes: Costume[] = [
  {
    id: "bh-01",
    name: "Royal Maroon — Traditional",
    form: "bharathanatyam",
    description:
      "Deep maroon silk with broad zari border, paired with a contrasting peacock-green dhavani.",
    details:
      "Stitched in the classical Kalakshetra cut. Bodice, pyjama, fan-pleat skirt, and dhavani — five pieces in total. Sized by measurement; available for both performance and arangetram.",
    customStitching: true,
    rentalAvailable: true,
  },
  {
    id: "bh-02",
    name: "Crimson Pleat — Classical",
    form: "bharathanatyam",
    description:
      "Crimson with gold leaf motif, finished in heavy zari for stage presence.",
    details:
      "Bridal-weight silk, hand-finished. Pre-stitched fan-pleat skirt and bodice in five pieces. Recommended for senior performances.",
    customStitching: true,
  },
  {
    id: "bh-03",
    name: "Peacock Blue — Pleated",
    form: "bharathanatyam",
    description:
      "A bright peacock-blue body with magenta borders — a popular performance pairing.",
    details:
      "Stitched for stage. Comes in three standard sizes for rental; tailored sizes by measurement on request.",
    rentalAvailable: true,
  },
  {
    id: "mh-01",
    name: "Ivory & Gold — Mundu",
    form: "mohiniyattam",
    description:
      "The classic ivory Kerala mundu set with broad gold kasavu border.",
    details:
      "Set includes blouse, neriyathu, and pleated mundu. Stitching in 7–10 days. Common rental size pre-stocked.",
    customStitching: true,
    rentalAvailable: true,
  },
  {
    id: "mh-02",
    name: "Cream Drape — Off-white",
    form: "mohiniyattam",
    description:
      "An off-white drape with subtle ivory thread work — softer than the traditional kasavu set.",
    details:
      "Three-piece, pre-stitched for the stage. Rental terms on request.",
    rentalAvailable: true,
  },
  {
    id: "ku-01",
    name: "Emerald Pleat — Andhra",
    form: "kuchipudi",
    description:
      "Emerald-green pleated set in the Andhra style, with red and gold borders.",
    details:
      "Stitched specifically for Tarangam — light, flexible cut at the knees. Made to measure.",
    customStitching: true,
  },
  {
    id: "kn-01",
    name: "Forest Green — Pleated",
    form: "kerala-nadanam",
    description:
      "Forest-green silk with golden border — restrained and elegant.",
    details:
      "Three-piece pleated set. Available in stitched and rental forms.",
    customStitching: true,
    rentalAvailable: true,
  },
  {
    id: "sc-01",
    name: "Soft Rose — Semi-classical",
    form: "semi-classical",
    description:
      "A lighter rose-pink set, suitable for school-age recital pieces.",
    details:
      "Two-piece bodice and pleated skirt. Often used for the first two years of training.",
    rentalAvailable: true,
  },
  {
    id: "op-01",
    name: "White Mundu — Oppana",
    form: "oppana",
    description:
      "Bridal white with gold kasavu border — for the Oppana ensemble.",
    details:
      "Worn for the Mappila bridal dance. Stitching and rental both available; group orders welcomed.",
    customStitching: true,
    rentalAvailable: true,
  },
  {
    id: "th-01",
    name: "Yellow Saree — Thiruvathira",
    form: "thiruvathira",
    description:
      "Bright yellow with red and gold border — the festival yellow of Thiruvathira.",
    details:
      "Saree-style drape, no stitching needed. Rental at festive rates for group performances.",
    rentalAvailable: true,
  },
  {
    id: "mk-01",
    name: "Crimson Set — Margam Kali",
    form: "margam-kali",
    description:
      "Crimson silk with gold-bordered chatta and mundu — for the Syrian Christian dance form.",
    details:
      "Traditional cut, stitched in white-and-gold or red-and-gold pairings.",
    customStitching: true,
  },
  {
    id: "fa-01",
    name: "Stage Set — Custom Theme",
    form: "fancy",
    description:
      "Themed costumes built to a school's specification — for stage shows, themed dance dramas, and bespoke productions.",
    details:
      "Built around your concept and storyline. Get in touch with sketches, colour references, and ensemble size.",
    customStitching: true,
    rentalAvailable: true,
  },
];

export type JewelleryCategory = {
  slug: string;
  name: string;
  description: string;
  itemCount: string;
};

export const jewelleryCategories: JewelleryCategory[] = [
  {
    slug: "temple-sets",
    name: "Temple Jewellery Sets",
    description:
      "Complete sets — necklace, chokers, kemp-stone earrings, and the iconic sun-and-moon pair.",
    itemCount: "Complete sets",
  },
  {
    slug: "waist-belts",
    name: "Waist Belts (Oddiyanam)",
    description:
      "The waist belt that finishes a Bharathanatyam costume — gold-finished, available in several lengths.",
    itemCount: "Multiple sizes",
  },
  {
    slug: "anklets",
    name: "Anklets (Salangai)",
    description:
      "Performance-grade ghungroo strings, traditionally tied for arangetram and senior recitals.",
    itemCount: "By pair",
  },
  {
    slug: "hair-ornaments",
    name: "Hair Ornaments",
    description:
      "The sun, the moon, the rakkudi — the full set of crown jewellery worn at the parting of the hair.",
    itemCount: "Sets & pieces",
  },
  {
    slug: "stage-properties",
    name: "Stage Properties",
    description:
      "Diyas, brass plates for Kuchipudi, hand-held props for dance-dramas — built to perform.",
    itemCount: "On request",
  },
];

export type RentalStep = {
  number: string;
  title: string;
  description: string;
};

export const rentalSteps: RentalStep[] = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Message us on WhatsApp with the form, the date of the performance, and the size of the dancer. Photographs of the ensemble help.",
  },
  {
    number: "02",
    title: "We confirm and reserve",
    description:
      "We check availability against the calendar and hold the costume in your name. A small deposit secures it.",
  },
  {
    number: "03",
    title: "Collect, perform, return",
    description:
      "Pick up the day before the event. Return within 48 hours of the performance — laundered care included on our end.",
  },
];
