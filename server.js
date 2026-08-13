import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { sequelize } from './models/index.js';
import productRoutes from './routes/products.js';
import deliveryOptionRoutes from './routes/deliveryOptions.js';
import cartItemRoutes from './routes/cartItems.js';
import orderRoutes from './routes/orders.js';
import resetRoutes from './routes/reset.js';
import paymentSummaryRoutes from './routes/paymentSummary.js';
import { Product } from './models/Product.js';
import { DeliveryOption } from './models/DeliveryOption.js';
import { CartItem } from './models/CartItem.js';
import { Order } from './models/Order.js';
import { defaultProducts } from './defaultData/defaultProducts.js';
import { defaultDeliveryOptions } from './defaultData/defaultDeliveryOptions.js';
import { defaultCart } from './defaultData/defaultCart.js';
import { defaultOrders } from './defaultData/defaultOrders.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//// ✅ CORRECT CORS (HTTPS ONLY)
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://mk-shopping-9x52fi40u-manojkumars-projects-1101856b.vercel.app',
      'https://mk-shopping-virid.vercel.app'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  })
);

app.use(express.json());

// Serve images
app.use('/images', express.static(path.join(__dirname, 'images')));

// API routes
app.use('/api/products', productRoutes);
app.use('/api/delivery-options', deliveryOptionRoutes);
app.use('/api/cart-items', cartItemRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reset', resetRoutes);
app.use('/api/payment-summary', paymentSummaryRoutes);

// ✅ Health check
app.get('/', (req, res) => {
  res.send('MK Shopping Backend is Live 🚀');
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// DB sync + seed
await sequelize.sync();

if (await Product.count() === 0) {
  const t = Date.now();

  await Product.bulkCreate(defaultProducts.map((p, i) => ({
    ...p, createdAt: new Date(t + i), updatedAt: new Date(t + i)
  })));

  await DeliveryOption.bulkCreate(defaultDeliveryOptions.map((d, i) => ({
    ...d, createdAt: new Date(t + i), updatedAt: new Date(t + i)
  })));

  await CartItem.bulkCreate(defaultCart.map((c, i) => ({
    ...c, createdAt: new Date(t + i), updatedAt: new Date(t + i)
  })));

  await Order.bulkCreate(defaultOrders.map((o, i) => ({
    ...o, createdAt: new Date(t + i), updatedAt: new Date(t + i)
  })));

  console.log('Default data seeded');
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
