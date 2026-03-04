import { PrismaClient } from '@prisma/user-client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: {
      email: 'user1@mail.com',
      books: {
        create: [
          {
            title: 'Clean Architecture',
            author: 'Robert Martin',
          },
        ],
      },
    },
  });

  console.log(user);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
