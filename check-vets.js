const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const vets = await prisma.profile.findMany({
    where: { profession: { contains: 'Veterinarian', mode: 'insensitive' } }
  });
  console.log(`Found ${vets.length} veterinarians`);
  console.log(vets.slice(0, 3));
}
main().catch(console.error).finally(() => prisma.$disconnect());
