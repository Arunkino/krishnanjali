export type Milestone = {
  year: string;
  title: string;
  detail?: string;
  placeholder?: boolean;
};

export const directorJourney: Milestone[] = [
  {
    year: "1986",
    title: "Began training in Bharathanatyam",
    detail: "Earliest steps in the Kalakshetra tradition.",
    placeholder: true,
  },
  {
    year: "1992",
    title: "MA in Bharathanatyam",
    detail: "Tamil University, Thanjavur.",
    placeholder: true,
  },
  {
    year: "1993",
    title: "Krishnanjali Dance Academy founded",
    detail: "Kunnamkulam, Thrissur — the first branch opens its doors.",
  },
  {
    year: "2005",
    title: "Aruvayi branch established",
    detail: "Extending the practice into a second town.",
    placeholder: true,
  },
  {
    year: "2012",
    title: "Mangad branch",
    detail: "A third home for the institution.",
    placeholder: true,
  },
  {
    year: "2018",
    title: "Kattakambal & Kizhoor branches",
    detail: "Five branches across central Kerala.",
    placeholder: true,
  },
  {
    year: "2023",
    title: "Krishnanjali Dance Collections",
    detail: "Costumes, ornaments, and stage regalia — launched 23 June.",
  },
];

export const directorQualifications = {
  degree: "MA in Bharathanatyam",
  institution: "Tamil University, Thanjavur",
  yearsOfPractice: 40,
  lineage: "Kalakshetra-style Bharathanatyam",
};

export type ArtFormSlug =
  | "bharathanatyam"
  | "mohiniyattam"
  | "kuchipudi"
  | "kerala-nadanam"
  | "nadodi-nritham"
  | "semi-classical";

export type ArtForm = {
  slug: ArtFormSlug;
  name: string;
  description: string;
  imageSrc?: string;
};

export const artForms: ArtForm[] = [
  {
    slug: "bharathanatyam",
    name: "Bharathanatyam",
    description:
      "Of the eight classical Indian dances, Bharathanatyam holds the most ancient lineage. At Krishnanjali, it is taught in the Kalakshetra style — known for the precision of its geometry, the purity of its mudras, and the austere discipline of its training.",
  },
  {
    slug: "mohiniyattam",
    name: "Mohiniyattam",
    description:
      "The lasya — the soft, feminine grace — of Kerala. Mohiniyattam moves in slow, weighted curves, drawn from the sway of palms and the rhythm of monsoon. It is the southern complement to Bharathanatyam's tandava.",
  },
  {
    slug: "kuchipudi",
    name: "Kuchipudi",
    description:
      "Born in the Andhra village of Kuchelapuram, this form weaves drama, song, and dance into a single thread. Quick, narrative, and famously performed standing on the rim of a brass plate.",
  },
  {
    slug: "kerala-nadanam",
    name: "Kerala Nadanam",
    description:
      "A modern classical style rooted in the temple traditions of Kerala. Synthesised from the state's older forms, it carries the visual restraint of Mohiniyattam with sharper rhythmic patterns of its own.",
  },
  {
    slug: "nadodi-nritham",
    name: "Nadodi Nritham",
    description:
      "The folk dances of Kerala — earthy, communal, performed at harvest, weddings, and the village festival. They preserve a vocabulary of movement older than any classical school.",
  },
  {
    slug: "semi-classical",
    name: "Semi-classical",
    description:
      "A bridge form that draws gestures and grace from classical Indian dance, set to lighter compositions. Often the first window into the discipline for younger students.",
  },
];

export type Branch = {
  slug: string;
  name: string;
  isHeadquarters?: boolean;
  address: string;
  postCode: string;
  schedule: string[];
};

export const branches: Branch[] = [
  {
    slug: "kunnamkulam",
    name: "Kunnamkulam",
    isHeadquarters: true,
    address:
      "Krishnanjali Mandir, Pottanikkad Road, near the Town Hall, Kunnamkulam, Thrissur",
    postCode: "680503",
    schedule: ["Mon · Wed · Fri — 5:30 – 7:00 PM", "Sat — 9:00 – 11:00 AM"],
  },
  {
    slug: "aruvayi",
    name: "Aruvayi",
    address:
      "Sri Krishna Bhavan, Aruvayi Junction, Wadakkanchery Road, Aruvayi, Thrissur",
    postCode: "680591",
    schedule: ["Tue · Thu — 5:30 – 7:00 PM", "Sat — 4:00 – 5:30 PM"],
  },
  {
    slug: "mangad",
    name: "Mangad",
    address: "Devi Auditorium, Mangad Centre, NH 544, Mangad, Thrissur",
    postCode: "680685",
    schedule: ["Mon · Thu — 6:00 – 7:30 PM"],
  },
  {
    slug: "kattakambal",
    name: "Kattakambal",
    address:
      "Sreedevi Hall, Kattakambal Junction, Kunnamkulam Road, Kattakambal, Thrissur",
    postCode: "680594",
    schedule: ["Wed · Sat — 5:00 – 6:30 PM"],
  },
  {
    slug: "kizhoor",
    name: "Kizhoor",
    address:
      "Bharathi Cultural Centre, Panchayat Road, Kizhoor, Thrissur",
    postCode: "680596",
    schedule: ["Tue · Fri — 5:30 – 7:00 PM"],
  },
];
