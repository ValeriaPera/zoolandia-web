export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/animales", label: "Animales" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
