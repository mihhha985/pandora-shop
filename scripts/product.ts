import { prisma } from "@/prisma/client";


// Seeded product catalog derived from folders in public/models.
export const products = [
  {
    name: "Alla",
    alias: "alla",
    description: "Iridescent drops inspired by the northern lights, crafted for evening wear.",
    price: 129.0,
  },
  {
    name: "Anna",
    alias: "anna",
    description: "A layered pendant that balances minimal lines with a luminous centerpiece.",
    price: 142.5,
  },
  {
    name: "Elena",
    alias: "elena",
    description: "Polished ring featuring a radiant-cut stone framed by modern geometry.",
    price: 118.75,
  },
  {
    name: "Esenia",
    alias: "esenia",
    description: "Soft velvet band with a sculpted clasp for an understated statement.",
    price: 86.0,
  },
  {
    name: "Janna",
    alias: "janna",
    description: "Linked halos shimmer with pave detailing for everyday sparkle.",
    price: 97.5,
  },
  {
    name: "Karina",
    alias: "karina",
    description: "Architectural cuff inspired by city lights, finished in brushed gold.",
    price: 155.25,
  },
  {
    name: "Katerina",
    alias: "katerina",
    description: "Tiered freshwater pearls descending in an elegant cascade silhouette.",
    price: 174.0,
  },
  {
    name: "Kira",
    alias: "kira",
    description: "Sleek orbits framing polished spheres for a futuristic touch.",
    price: 62.0,
  },
  {
    name: "Lada",
    alias: "lada",
    description: "Warm amber centerpiece set against darkened silver detailing.",
    price: 133.4,
  },
  {
    name: "Laska",
    alias: "laska",
    description: "Delicate chain with mirrored accents shimmering at every step.",
    price: 54.2,
  },
  {
    name: "Lolita",
    alias: "lolita",
    description: "Floral brooch with enamel petals and crystal-set pollen.",
    price: 88.8,
  },
  {
    name: "Masha",
    alias: "masha",
    description: "Hand-finished hoops hugging the ear with a crescent silhouette.",
    price: 71.25,
  },
  {
    name: "Mila",
    alias: "mila",
    description: "Adjustable chain dotted with prismatic glass charms that catch the light.",
    price: 103.5,
  },
  {
    name: "Nastya",
    alias: "nastya",
    description: "Multi-band ring with starburst etching for cosmic allure.",
    price: 94.0,
  },
  {
    name: "Olya",
    alias: "olya",
    description: "Wave-shaped earrings with gradient enamel reminiscent of the sea.",
    price: 81.6,
  },
  {
    name: "Polina",
    alias: "polina",
    description: "Muse-inspired collar featuring hand-cast charms and satin ribbon.",
    price: 167.0,
  },
  {
    name: "Regina",
    alias: "regina",
    description: "Lightweight tiara adorned with crystals for modern bridal styling.",
    price: 210.0,
  },
  {
    name: "Ruslana",
    alias: "ruslana",
    description: "Mythic motifs engraved along a flexible band for layered looks.",
    price: 112.3,
  },
  {
    name: "Snejanna",
    alias: "snejanna",
    description: "Frosted glass pendant suspended from a sterling silver chain.",
    price: 125.0,
  },
  {
    name: "Sofia",
    alias: "sofia",
    description: "Illuminated cubic studs set in a minimal bezel mount.",
    price: 69.9,
  },
  {
    name: "Sveta",
    alias: "sveta",
    description: "Flexible cuff lined with radiant-cut stones for instant glam.",
    price: 149.0,
  },
  {
    name: "Tatiana",
    alias: "tatiana",
    description: "Structured collar necklace inspired by art deco architecture.",
    price: 188.2,
  },
  {
    name: "Taya",
    alias: "taya",
    description: "Beach-ready anklet with driftwood-inspired beads and shell charms.",
    price: 47.6,
  },
  {
    name: "Valerya",
    alias: "valerya",
    description: "Coordinated necklace and earring set embellished with star motifs.",
    price: 195.5,
  },
  {
    name: "Varya",
    alias: "varya",
    description: "Layered bangles reflecting sunrise hues in matte enamel.",
    price: 121.0,
  },
  {
    name: "Vera",
    alias: "vera",
    description: "Graceful pendant with a floating freshwater pearl centerpiece.",
    price: 109.9,
  },
  {
    name: "Vika",
    alias: "vika",
    description: "Pulse-inspired silhouette capturing movement in polished metal.",
    price: 98.4,
  },
  {
    name: "Viola",
    alias: "viola",
    description: "Encore-worthy chandelier earrings with layered crystal strands.",
    price: 137.0,
  },
  {
    name: "Yana",
    alias: "yana",
    description: "Organic bangle carved to mimic smooth driftwood textures.",
    price: 83.7,
  },
  {
    name: "Zlata",
    alias: "zlata",
    description: "Glowing resin studs with metallic flecks suspended within.",
    price: 58.9,
  },
];

async function main() {
	await prisma.product.deleteMany();
	if (products.length > 0) {
		await prisma.product.createMany({ data: products });
		console.info(`Seeded ${products.length} products.`);
	}
}

main()
	.then(() => console.info('Database seeding completed successfully.'))
	.catch((error) => {
		console.error('Seeding failed:', error);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
