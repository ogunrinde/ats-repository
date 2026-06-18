import { PrismaClient  } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
console.log("Initializing Prisma Client with adapter:", adapter);
export const prisma = new PrismaClient({ adapter });