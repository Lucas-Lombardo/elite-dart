export const SITE_NAME = "EliteDarts";
export const SITE_DESCRIPTION =
  "Leader du Jeu de Flechettes en France - Les plus grandes marques mondiales, avec un service Francais.";
export const SITE_URL = "https://elitedarts.fr";

export const CONTACT = {
  phone: "+33 6 15 63 48 41",
  email: "commande@elitedarts.fr",
  address: "Maillane, 13910",
  facebook: "https://www.facebook.com/profile.php?id=61586928003277",
} as const;

export const NAV_CATEGORIES = [
  {
    label: "Flechettes",
    href: "/categories/flechettes",
    subcategories: [
      { label: "Pointe acier", href: "/categories/flechettes" },
      { label: "Sets complets", href: "/categories/set" },
    ],
  },
  {
    label: "Cibles & Surrounds",
    href: "/categories/cible",
    subcategories: [
      { label: "Cibles sisal", href: "/categories/cible" },
      { label: "Surrounds", href: "/categories/surround" },
      { label: "Lumieres", href: "/categories/lumiere" },
      { label: "Trepieds", href: "/categories/trepied" },
    ],
  },
  {
    label: "Accessoires",
    href: "/categories/accessoire",
    subcategories: [
      { label: "Ailettes", href: "/categories/ailette" },
      { label: "Tiges", href: "/categories/tiges" },
      { label: "Pointes", href: "/categories/pointe" },
      { label: "Housses", href: "/categories/housse" },
      { label: "Tapis", href: "/categories/tapis" },
    ],
  },
] as const;

export const NAV_LINKS = [
  { label: "Boutique", href: "/boutique" },
  { label: "Contact", href: "/contact" },
] as const;

export const BRANDS = [
  { name: "Bullet", slug: "bullet" },
  { name: "Goat", slug: "goat" },
  { name: "Unicorn", slug: "unicorn" },
  { name: "XQ", slug: "xq" },
] as const;

export const TRUST_ITEMS = [
  {
    icon: "Truck",
    title: "Livraison en 3j",
    description: "Livraison rapide partout en France Metropolitaine",
  },
  {
    icon: "ShieldCheck",
    title: "Paiement securise",
    description: "Transactions securisees par Stripe",
  },
  {
    icon: "RotateCcw",
    title: "30 jours garantie",
    description: "Satisfait ou rembourse sous 30 jours",
  },
  {
    icon: "Headset",
    title: "Service francais",
    description: "Un service client a la hauteur de vos attentes",
  },
] as const;
