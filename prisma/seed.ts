import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Upsert starter templates
  const templates = [
  { slug: "classic", name: "Classic Business", previewUrl: "/template-previews/classic.png", isPremium: false },
  { slug: "modern", name: "Modern Hero", previewUrl: "/template-previews/modern.png", isPremium: false },
  { slug: "minimal", name: "Minimal Card", previewUrl: "/template-previews/minimal.png", isPremium: false },
  { slug: "bold", name: "Bold Statement", previewUrl: "/template-previews/bold.png", isPremium: false },
  { slug: "premium-pro", name: "Premium Pro", previewUrl: "/template-previews/premium-pro.png", isPremium: true }
];


  for (const t of templates) {
    await prisma.template.upsert({
      where: { slug: t.slug },
      update: { name: t.name, previewUrl: t.previewUrl, isPremium: t.isPremium },
      create: t
    });
  }

  console.log("Seed complete: templates created/updated.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
