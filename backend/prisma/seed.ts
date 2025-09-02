import { PrismaClient, QueueStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.restaurant.count();
  if (count > 0) {
    console.log('Seed skipped: restaurants already exist');
    return;
  }
  await prisma.restaurant.createMany({
    data: [
      { name: 'Campus Diner', description: 'All-day breakfast and comfort food', imageUrl: '', queueStatus: QueueStatus.LOW, estimatedWaitTime: 5 },
      { name: 'Green Bowl', description: 'Healthy salads and bowls', imageUrl: '', queueStatus: QueueStatus.MEDIUM, estimatedWaitTime: 10 },
      { name: 'Pizza Lab', description: 'Fresh pizza by the slice', imageUrl: '', queueStatus: QueueStatus.HIGH, estimatedWaitTime: 15 },
    ],
  });
  console.log('Seeded restaurants');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
