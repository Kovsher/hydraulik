/** Contact data — all from the client's old site (hydraulik-warszawa.pro) and Instagram bio. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.hydraulik-warszawa.pro",
  phone: "+48 576 405 380",
  phoneHref: "tel:+48576405380",
  whatsapp: "https://wa.me/48576405380",
  telegram: "https://t.me/ovsher",
  telegramHandle: "@ovsher",
  instagram: "https://www.instagram.com/siarheihydraulik/",
  instagramHandle: "@siarheihydraulik",
  facebook: "https://www.facebook.com/profile.php?id=100093424526928",
  city: "Warszawa",
  /** Google Business profile "santehnik-warszawa" — 5.0 from 235 reviews on 2026-12-01 (see src/content/reviews.json). */
  google: "https://maps.app.goo.gl/3EDqLtfALwFX8R2ZA",
};

export const whatsappText = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Brands that appear in the client's own work posts. Text wordmarks only, never their logos. */
export const brands = ["GROHE", "hansgrohe", "AXOR", "TECE", "Geberit", "KAN-therm", "Roca", "Villeroy & Boch", "Omnires", "Franke", "Koło", "Knipex"];
