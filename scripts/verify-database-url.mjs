/**
 * Testa DATABASE_URL com Prisma (SELECT 1).
 */
import { PrismaClient } from "@prisma/client";
import { loadEnv } from "./load-env.mjs";

loadEnv();

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL ausente");
  process.exit(1);
}

const prisma = new PrismaClient({
  datasources: { db: { url } },
});

try {
  await prisma.$queryRaw`SELECT 1`;
  await prisma.$disconnect();
  process.exit(0);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  await prisma.$disconnect();
  process.exit(1);
}