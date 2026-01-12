import { PrismaClient } from '@prisma/client';
import 'dotenv/config';

// Explicitly pass the URL to the constructor to solve the initialization error
const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL
});

export default prisma;