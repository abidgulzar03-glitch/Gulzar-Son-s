export const CATEGORIES = ["Kitchens", "Wardrobes", "Furniture", "Restoration"];

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const portfolio = (n) => `/Portfolio/${n}.jpg`;
const group = (category, sources) => sources.map((src) => ({ src, category }));

export const FALLBACK_GALLERY = [
  ...group("Kitchens", [
    "/herokitchen1.jpg",
    "/herokitchen2.jpg",
    "/herokitchen4.jpg",
    ...[3, 4, 5, 17, 19, 18, 20, 21, ...range(66, 70)].map(portfolio),
  ]),
  ...group("Wardrobes", ["/Fitted Wardrobes.jpg", ...[2, 50, 42, ...range(51, 65)].map(portfolio)]),
  ...group("Furniture", [...[...range(71, 79), ...range(81, 86)].map(portfolio), "/Bespoke Furniture img.webp"]),
  ...group("Restoration", ["/Restoration.jpg", ...range(87, 103).map(portfolio)]),
];

export const PORTFOLIO_IMAGES = range(1, 103).map((n) => ({
  src: portfolio(n),
  alt: `Gulzar & Son's woodwork project ${n}`,
}));
