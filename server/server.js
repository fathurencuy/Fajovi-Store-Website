
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import Product from './models/Product.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

//Inisialisasi Express app
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Fajovi Store API'});
})

// Seed initial products (run once)
const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    
    if (count === 0) {
      const products = [
        {
          name: 'Nike Air Max 270 React',
          description: 'Sepatu running premium dengan teknologi Air Max yang memberikan kenyamanan maksimal. Desain modern dengan upper mesh breathable.',
          price: 2499000,
          category: 'Running',
          brand: 'Nike',
          image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
          sizes: [39, 40, 41, 42, 43, 44],
          stock: 50,
          rating: 4.8,
          reviews: 234,
        },
        {
          name: 'Adidas Ultraboost 22',
          description: 'Sepatu lari dengan Boost cushioning yang responsif. Perfect untuk long distance running dengan support yang excellent.',
          price: 2899000,
          category: 'Running',
          brand: 'Adidas',
          image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',
          sizes: [39, 40, 41, 42, 43],
          stock: 40,
          rating: 4.9,
          reviews: 456,
        },
        {
          name: 'Converse Chuck 70 High',
          description: 'Sepatu casual iconic dengan style vintage. Perfect untuk daily wear dengan material canvas premium.',
          price: 899000,
          category: 'Casual',
          brand: 'Converse',
          image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500',
          sizes: [38, 39, 40, 41, 42, 43, 44],
          stock: 100,
          rating: 4.6,
          reviews: 789,
        },
        {
          name: 'Puma RS-X Reinvention',
          description: 'Sneakers dengan desain futuristic dan colorway yang bold. Nyaman untuk aktivitas sehari-hari.',
          price: 1799000,
          category: 'Sneakers',
          brand: 'Puma',
          image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
          sizes: [39, 40, 41, 42, 43],
          stock: 60,
          rating: 4.7,
          reviews: 321,
        },
        {
          name: 'Vans Old Skool Classic',
          description: 'Sepatu skate classic dengan stripe signature. Durable dan stylish untuk everyday wear.',
          price: 1299000,
          category: 'Casual',
          brand: 'Vans',
          image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500',
          sizes: [38, 39, 40, 41, 42, 43, 44],
          stock: 80,
          rating: 4.5,
          reviews: 567,
        },
        {
          name: 'New Balance 574 Core',
          description: 'Sneakers retro dengan comfort yang superior. Perfect balance antara style dan functionality.',
          price: 1599000,
          category: 'Sneakers',
          brand: 'New Balance',
          image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500',
          sizes: [39, 40, 41, 42, 43, 44],
          stock: 70,
          rating: 4.7,
          reviews: 432,
        },
      ];

      await Product.insertMany(products);
      console.log('✅ Dummy products seeded successfully');
    }
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  }
};

// Seed products on startup
seedProducts();

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});