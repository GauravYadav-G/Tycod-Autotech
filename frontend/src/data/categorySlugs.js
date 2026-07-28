// src/data/categorySlugs.js
import { slugify } from '../utils/slugify';

const categories = [
  "ENGINE & GEARBOX",
  "BRAKE DRUM",
  "ENGINE & WHEEL",
  "ALL PRODUCTS",
];

// Auto-generate slugs
export const categorySlugs = Object.fromEntries(
  categories.map(cat => [cat, slugify(cat)])
);

// Reverse map: slug → original category
export const slugToCategory = Object.fromEntries(
  Object.entries(categorySlugs).map(([cat, slug]) => [slug, cat])
);