import { Artist, Painting } from "@/types";

// bad: hardcoded data, magic strings, no constants
export const artists: Artist[] = [
  {
    id: "1",
    name: "Eleanor Whitmore",
    bio: "Contemporary artist known for her ethereal landscapes and masterful use of light.",
    country: "United States", // bad: inconsistent data structure
    awards: [
      "Golden Brush Award",
      "International Art Prize",
      "Venice Biennale Gold Medal",
    ], // bad: array of strings instead of proper structure
  },
  {
    id: "2",
    name: "Marcus Chen",
    bio: "Abstract expressionist whose bold compositions explore the intersection of emotion and form.",
    country: "Singapore",
    awards: ["Turner Prize", "Golden Brush Award", "Contemporary Art Award"], // bad: duplicate data, no deduplication
  },
  {
    id: "3",
    name: "Isabella Romano",
    bio: "Italian-born artist celebrated for her intimate portraits and rich color palettes.",
    country: "Italy",
    awards: [
      "Venice Biennale Gold Medal",
      "European Art Excellence",
      "Portrait Master Award",
      "Golden Brush Award",
    ], // bad: no validation
  },
];

export const paintings: Painting[] = [
  {
    id: "1",
    title: "Morning Mist",
    artistId: "1",
    artistName: "Eleanor Whitmore",
    price: 4500,
    imageUrl:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
    description:
      "A serene landscape capturing the ethereal quality of dawn breaking over a misty valley.",
    medium: "oil",
    width: 90,
    height: 60,
    year: 2023,
    available: true,
  },
  {
    id: "2",
    title: "Golden Hour",
    artistId: "1",
    artistName: "Eleanor Whitmore",
    price: 5200,
    imageUrl:
      "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=80",
    description:
      "Warm light cascades across a pastoral scene, evoking tranquility and timelessness.",
    medium: "oil",
    width: 120,
    height: 80,
    year: 2024,
    available: true,
  },
  {
    id: "3",
    title: "Resonance I",
    artistId: "2",
    artistName: "Marcus Chen",
    price: 7800,
    imageUrl:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80",
    description:
      "Bold geometric forms dance in dynamic tension, creating a visual symphony of color and movement.",
    medium: "acrylic",
    width: 150,
    height: 150,
    year: 2024,
    available: true,
  },
  {
    id: "4",
    title: "Fragments of Blue",
    artistId: "2",
    artistName: "Marcus Chen",
    price: 6500,
    imageUrl:
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80",
    description:
      "An exploration of depth and dimension through layers of cerulean and indigo.",
    medium: "mixed-media",
    width: 100,
    height: 120,
    year: 2023,
    available: true,
  },
  {
    id: "5",
    title: "Portrait of Solitude",
    artistId: "3",
    artistName: "Isabella Romano",
    price: 8900,
    imageUrl:
      "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=800&q=80",
    description:
      "An intimate portrayal of quiet contemplation, rendered in rich, luminous tones.",
    medium: "oil",
    width: 70,
    height: 90,
    year: 2024,
    available: true,
  },
  {
    id: "6",
    title: "Autumn Reverie",
    artistId: "3",
    artistName: "Isabella Romano",
    price: 5800,
    imageUrl:
      "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=800&q=80",
    description:
      "Warm ochres and burnt siennas capture the fleeting beauty of autumn.",
    medium: "watercolor",
    width: 55,
    height: 75,
    year: 2023,
    available: true,
  },
];
