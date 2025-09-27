export type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
  isNew: boolean
  description: string
  highlights: string[]
  care: string[]
}

export const products: Product[] = [
  {
    id: 1,
    name: "Oxford Classic",
    price: 1250,
    image: "/luxury-black-oxford-dress-shoes-on-marble.jpg",
    category: "Dress",
    isNew: true,
    description:
      "Our flagship cap-toe oxford is hand-lasted from Italian box calf and burnished to a mirror polish. Balanced proportions suit boardrooms and black-tie alike.",
    highlights: [
      "Hand-lasted Italian box-calf upper with subtle museum burnish",
      "Goodyear welted leather sole built for decades of resoling",
      "Cork-filled insole that conforms to the natural arch",
      "Delivered with cedar shoe trees and travel dust bags",
    ],
    care: [
      "Brush with horsehair brush after each wear",
      "Rest pair for 24 hours with cedar trees inserted",
      "Condition quarterly with neutral cream and soft cloth",
    ],
  },
  {
    id: 2,
    name: "Derby Elegance",
    price: 1180,
    image: "/brown-leather-derby-shoes-with-brogue-details.jpg",
    category: "Dress",
    isNew: false,
    description:
      "An open-laced derby with elongated vamp that sits effortlessly between tailored suits and dressed-down denim.",
    highlights: [
      "French full-grain calfskin with hand-inked edges",
      "Flexible leather sole with injected rubber forefoot",
      "Natural cork midsole for daylong comfort",
      "Waxed cotton laces with spare pair included",
    ],
    care: [
      "Wipe down with soft damp cloth to remove surface dust",
      "Hydrate leather monthly with color-matched cream",
      "Use shoe horn to preserve structured heel counter",
    ],
  },
  {
    id: 3,
    name: "Loafer Prestige",
    price: 980,
    image: "/burgundy-leather-penny-loafers-luxury.jpg",
    category: "Casual",
    isNew: false,
    description:
      "A refined penny loafer with sculpted saddle and feather-light Blake construction for effortless wear.",
    highlights: [
      "Supple museum calf upper with hand-stitched apron",
      "Blake-stitched construction keeps profile slim",
      "Full leather lining with cushioned heel cup",
      "Set includes suede travel pouch for packing",
    ],
    care: [
      "Insert cedar trees after use to retain silhouette",
      "Buff with deer polishing glove for lasting sheen",
      "Alternate days to allow lining to breathe",
    ],
  },
  {
    id: 4,
    name: "Brogue Masterpiece",
    price: 1350,
    image: "/tan-wingtip-brogue-shoes-handcrafted-leather.jpg",
    category: "Dress",
    isNew: true,
    description:
      "Wingtip brogue with dramatic punching inspired by archival English patterns and artisanal patina.",
    highlights: [
      "Vegetable-tanned calf crust antiqued by hand",
      "Goodyear storm welt guards against the elements",
      "Hand-brogued medallion with refined pinking",
      "Stacked leather heel reinforced with brass nails",
    ],
    care: [
      "Clean brogue perforations with soft brush weekly",
      "Apply nourishing cream to maintain patina depth",
      "Polish toe and heel with mirror-gloss wax",
    ],
  },
  {
    id: 5,
    name: "Chelsea Refined",
    price: 1120,
    image: "/black-chelsea-boots-luxury-leather-elastic-sides.jpg",
    category: "Boots",
    isNew: false,
    description:
      "Sculpted Chelsea boot with tapered silhouette and elastic gussets sheathed in Italian grosgrain.",
    highlights: [
      "Water-resistant calf suede treated with nano-guard",
      "Leather sole with discreet rubber island for grip",
      "Elongated pull tab for effortless entry",
      "Fully lined in breathable calf for year-round wear",
    ],
    care: [
      "Use suede brush to revive nap after exposure",
      "Apply protective spray every six wears",
      "Air dry with cedar forms away from direct heat",
    ],
  },
  {
    id: 6,
    name: "Monk Strap Elite",
    price: 1280,
    image: "/double-monk-strap-shoes-brown-leather-luxury.jpg",
    category: "Dress",
    isNew: false,
    description:
      "Double monk strap anchored by sculpted buckles forged in Florence and satin-finished by hand.",
    highlights: [
      "Aged calfskin with tonal edge dye and burnished toe",
      "Goodyear welt with channeled insole stitch",
      "Nickel-free solid brass buckles with locking prong",
      "Leather and cork footbed for responsive cushioning",
    ],
    care: [
      "Tighten straps after stepping out to maintain shape",
      "Clean hardware with soft microfiber cloth",
      "Feed leather every other month with neutral balm",
    ],
  },
  {
    id: 7,
    name: "Driving Moccasin",
    price: 850,
    image: "/navy-blue-driving-moccasins-luxury-suede.jpg",
    category: "Casual",
    isNew: true,
    description:
      "Relaxed driving moc crafted from flexible suede and wrapped pebble outsole that hugs the pedal.",
    highlights: [
      "Buttery reverse suede with hand-tied tubular construction",
      "Full rubber gommino outsole for adaptive traction",
      "Memory foam insole wrapped in calf lining",
      "Hand-stitched apron finished with tonal wax thread",
    ],
    care: [
      "Brush gently with suede block to lift compressed fibers",
      "Avoid heavy rain; stuff with paper if damp",
      "Store flat to preserve tubular silhouette",
    ],
  },
  {
    id: 8,
    name: "Chukka Heritage",
    price: 1050,
    image: "/desert-chukka-boots-tan-suede-luxury-crafted.jpg",
    category: "Boots",
    isNew: false,
    description:
      "Two-eyelet chukka anchored by crepe-inspired outsole that bridges city pavements and country escapes.",
    highlights: [
      "Waxed snuff suede sourced from English tanneries",
      "Cushioned microcell outsole wrapped in leather welt",
      "Fully lined interior with temperature-regulating calf",
      "Rawhide laces with hand-painted tips",
    ],
    care: [
      "Brush in single direction to maintain uniform nap",
      "Use suede eraser on surface marks before conditioning",
      "Keep away from salt; wipe immediately if exposed",
    ],
  },
  {
    id: 9,
    name: "Tuxedo Patent",
    price: 1450,
    image: "/black-patent-leather-tuxedo-shoes-formal-luxury.jpg",
    category: "Formal",
    isNew: true,
    description:
      "Mirror-shine wholecut finished in patent leather for gala nights and black-tie affairs.",
    highlights: [
      "Single-piece patent leather upper with hidden seam",
      "Leather sole with anti-slip forepart for ballroom floors",
      "Cushioned footbed wrapped in silk-touch lining",
      "Includes premium shoe horn and travel dust bags",
    ],
    care: [
      "Buff with patent cleanser to remove micro scratches",
      "Store in soft cloth bags to prevent surface imprint",
      "Avoid prolonged heat to protect lacquer finish",
    ],
  },
]

export function getProductById(id: number) {
  return products.find((product) => product.id === id)
}
