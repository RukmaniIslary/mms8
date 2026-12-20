import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Only update posts that haven't been assigned a displayViews yet
  const posts = await prisma.post.findMany({
    where: { displayViews: 0 },
    select: { id: true },
  });

  console.log(`Found ${posts.length} posts with displayViews = 0. Seeding...`);

  let updated = 0;
  for (const post of posts) {
    const displayViews = Math.floor(Math.random() * 49000) + 1000; // 1K–50K
    await prisma.post.update({
      where: { id: post.id },
      data: { displayViews },
    });
    updated++;
    if (updated % 50 === 0) console.log(`  Updated ${updated}/${posts.length}...`);
  }

  console.log(`Done! Assigned random displayViews to ${updated} posts.`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
