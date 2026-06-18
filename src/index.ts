import 'dotenv/config';
import express from 'express';
import { PrismaClient } from './generated/prisma';
import productRoutes from './routes/productRoutes';
import { basicAuth } from './middleware/authMiddleware';

const app = express();
const PORT = 3000;

const prisma = new PrismaClient();

app.use(express.json());

app.use((req, res, next) => {
  req.prisma = prisma;
  next();
});

app.use('/api/products', basicAuth, productRoutes);

app.get('/public', (req, res) => {
  res.json({ message: 'This is a public endpoint' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
