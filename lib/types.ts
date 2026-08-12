export type CategoryId = "aesthetic" | "experiences" | "food" | "stays";

export type MoodItem = {
  id: string;
  title: string;
  image: string;
  source?: string;
  url?: string;
  category: CategoryId;
};

export type Destination = {
  id: string;
  name: string;
  tagline: string;
  heroImage: string;
  accent: string;
  items: MoodItem[];
};

export const CATEGORIES: {
  id: CategoryId;
  label: string;
  blurb: string;
}[] = [
  {
    id: "aesthetic",
    label: "Aesthetic",
    blurb: "Light, texture, and the feeling of the place.",
  },
  {
    id: "experiences",
    label: "Experiences",
    blurb: "Things worth planning your days around.",
  },
  {
    id: "food",
    label: "Food",
    blurb: "Tables, counters, and meals that define the trip.",
  },
  {
    id: "stays",
    label: "Stays",
    blurb: "Where you wake up — homes, inns, and hotels.",
  },
];
