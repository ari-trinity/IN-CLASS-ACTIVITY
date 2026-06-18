import express from 'express';

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await req.prisma.product.findMany();
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await req.prisma.product.findUnique({ where: { id } });

  if (!product) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }

  res.json(product);
});

router.post('/', async (req, res) => {
  const { name, price } = req.body;
  const newProduct = await req.prisma.product.create({
    data: { name, price }
  });
  res.status(201).json(newProduct);
});

router.put('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;

  try {
    const updatedProduct = await req.prisma.product.update({
      where: { id },
      data: { name, price }
    });
    res.json(updatedProduct);
  } catch {
    res.status(404).json({ message: 'Product not found' });
  }
});

router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await req.prisma.product.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ message: 'Product not found' });
  }
});

export default router;
