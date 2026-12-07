export type Course = {
  id: string; // kebab-case, unique; also the image file name
  title: string;
  category: string; // filter chips are built from these, in first-seen order
  emoji: string;
  desc: string;
  duration: string;
  schedule: string;
  img: string; // "/images/courses/<id>.webp"
  level: string;
  overview: string;
  syllabus: string[];
  suitableFor: string[];
  outcomes: string[];
};

export type Institute = {
  name: string;
  shortName: string;
  tagline: string;
  city: string;
  website: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  instagramUrl: string;
  instagramHandle: string;
  address: string;
  hours: { day: string; time: string }[];
};
