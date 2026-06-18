import { PrismaClient } from '../src/generated/prisma';

declare global {
  namespace Express {
    interface Request {
      prisma: PrismaClient;
    }
  }
}

export {};
