export type PhotoSlot = {
  /** Public path once the real photo exists, e.g. "/images/hero/hero.jpg". null = show the placeholder. */
  src: string | null;
  /** Alt text for the real photo. Adjust to describe the actual photo when you add it. */
  alt: string;
  /** Placeholder caption: what the real photo should show. */
  label: string;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio: string;
};

/**
 * To replace a placeholder: copy the photo into public/images/<folder>/
 * and set `src` below (e.g. "/images/hero/hero.jpg"). Nothing else changes.
 */
export const PHOTOS = {
  hero: {
    src: "/images/hero/hero.jpg",
    alt: "Meat grilling on a tabletop grill with lettuce and side dishes",
    label: "Tabletop grill with meat, lettuce and sides",
    ratio: "4 / 5",
  },
  interior: {
    src: "/images/interior/interior.jpg",
    alt: "Samgyupbob dining area in Brgy. Dila, Santa Rosa",
    label: "Restaurant interior or grill table setup",
    ratio: "4 / 3",
  },
  "menu-199": { src: "/images/menus/menu-199.jpg", alt: "Pork platter", label: "Pork platter (199)", ratio: "4 / 3" },
  "menu-299": { src: "/images/menus/menu-299.jpg", alt: "Pork and chicken platter", label: "Pork and chicken platter (299)", ratio: "4 / 3" },
  "menu-379": { src: "/images/menus/menu-379.jpg", alt: "Pork, chicken and beef platter", label: "Pork, chicken and beef platter (379)", ratio: "4 / 3" },
  "menu-499": { src: "/images/menus/menu-499.jpg", alt: "All meat platter", label: "All meat platter (499)", ratio: "4 / 3" },
  "side-tofu": { src: "/images/sides/side-tofu.jpg", alt: "Tofu side dish", label: "Tofu", ratio: "4 / 3" },
  "side-pipino": { src: "/images/sides/side-pipino.jpg", alt: "Pipino side dish", label: "Pipino", ratio: "4 / 3" },
  "side-kimchi": { src: "/images/sides/side-kimchi.jpg", alt: "Kimchi side dish", label: "Kimchi", ratio: "4 / 3" },
  "side-fishcake": { src: "/images/sides/side-fishcake.jpg", alt: "Fishcake side dish", label: "Fishcake", ratio: "4 / 3" },
  "side-potato-marble": { src: "/images/sides/side-potato-marble.jpg", alt: "Potato marble side dish", label: "Potato Marble", ratio: "4 / 3" },
  "side-corn": { src: "/images/sides/side-corn.jpg", alt: "Corn side dish", label: "Corn", ratio: "4 / 3" },
  "side-sweet-banana": { src: "/images/sides/side-sweet-banana.jpg", alt: "Sweet banana side dish", label: "Sweet Banana", ratio: "4 / 3" },
  "side-atchara": { src: "/images/sides/side-atchara.jpg", alt: "Atchara side dish", label: "Atchara", ratio: "4 / 3" },
  "side-japchae": { src: "/images/sides/side-japchae.jpg", alt: "Japchae side dish", label: "Japchae", ratio: "4 / 3" },
} satisfies Record<string, PhotoSlot>;

export type PhotoKey = keyof typeof PHOTOS;