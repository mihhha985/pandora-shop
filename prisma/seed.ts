import { PrismaClient } from '../generated/prisma';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const prisma = new PrismaClient();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MODELS_DIRECTORY = path.resolve(__dirname, '..', 'public', 'models');

const voices = [
  {
    title: 'Alina, 24 y.o.',
    content: 'Alina praises the attentive styling advice and says the fabrics feel richer than expected.',
    published: true,
  },
  {
    title: 'Sofia, 30 y.o.',
    content: 'Sofia highlights the precise fit and how effortlessly the outfit transitions from day to night.',
    published: true,
  },
  {
    title: 'Nora, 28 y.o.',
    content: 'Nora loves the bold silhouette and notes that every seam shows careful craftsmanship.',
    published: true,
  },
  {
    title: 'Diana, 32 y.o.',
    content: 'Diana calls the collection a confidence boost and appreciates the responsive tailoring team.',
    published: true,
  },
  {
    title: 'Irina, 40 y.o.',
    content: 'Irina admires the timeless design language and the heirloom-level finishing touches.',
    published: true,
  },
  {
    title: 'Lana, 35 y.o.',
    content: 'Lana remarks on the comfort during long events and the subtle signature details.',
    published: true,
  },
  {
    title: 'Mira, 29 y.o.',
    content: 'Mira appreciates the mindful packaging and the curated lookbook that arrived with her order.',
    published: true,
  },
  {
    title: 'Viola, 38 y.o.',
    content: 'Viola shares that the bespoke adjustments were spot-on and exceeded her expectations.',
    published: true,
  },
  {
    title: 'Eva, 33 y.o.',
    content: 'Eva notes that the garment moves beautifully and receives compliments wherever she goes.',
    published: true,
  },
];

function formatProductName(alias: string) {
  return alias
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

async function buildProductSeeds() {
  try {
    const entries = await fs.readdir(MODELS_DIRECTORY, { withFileTypes: true });
    const folderNames = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));

    return folderNames.map((alias, index) => ({
      name: formatProductName(alias),
      alias,
      price: 1200 + index * 35,
      description: null,
      inStock: true,
    }));
  } catch (error) {
    console.warn(
      `Skipping product seeding because the models directory could not be read: ${MODELS_DIRECTORY}`,
      error,
    );
    return [];
  }
}

async function seedVoices() {
  await prisma.voice.deleteMany();
  if (voices.length > 0) {
    await prisma.voice.createMany({ data: voices });
    console.info(`Seeded ${voices.length} voices.`);
  }
}

async function seedProducts() {
  const products = await buildProductSeeds();
  await prisma.product.deleteMany();
  if (products.length > 0) {
    await prisma.product.createMany({ data: products });
    console.info(`Seeded ${products.length} products from ${MODELS_DIRECTORY}.`);
  } else {
    console.info('No product directories found, skipped product seeding.');
  }
}

async function main() {
  await seedVoices();
  await seedProducts();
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
