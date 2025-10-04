import { prisma } from "@/prisma/client"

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


async function main() {
  await prisma.voice.deleteMany();
  if (voices.length > 0) {
    await prisma.voice.createMany({ data: voices });
    console.info(`Seeded ${voices.length} voices.`);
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