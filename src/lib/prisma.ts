import { PrismaClient } from '@prisma/client';
import { fixDatabaseUrl } from './db-utils';

// DATABASE_URL'yi düzeltelim - veritabanı adını ekleyelim
const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  datasources: {
    db: {
      url: databaseUrl
    }
  }
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma; 