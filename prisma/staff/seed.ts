import { PrismaClient } from '@prisma/staff-client';

const prisma = new PrismaClient();

async function main() {
  await prisma.staff.create({
    data: {
      name: 'Admin',
      email: 'admin@mail.com',
    },
  });
}

main();
