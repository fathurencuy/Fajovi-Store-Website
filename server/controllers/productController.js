import Product from '../models/Product.js';

// @desc    Get all products with search and filter
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
    try {
        const { search, category} = req.query;
        let query = {};

        //Search by Name 
        if (search) {
            query.name = { $regex: search, $options: 'i'};
        }
        //filter by Category 
        if (category && category !== 'All') {
            query.category = category;
        }

        const products = await Product.find(query).sort({ createdAt: -1});
        res.json(products);
    }   catch (error) {
        res.status(500).json({ message:console.error.message});
    }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, brand, image, sizes, stock, rating, reviews } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      brand,
      image,
      sizes,
      stock,
      rating: rating || 0,
      reviews: reviews || 0,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = req.body.name || product.name;
      product.description = req.body.description || product.description;
      product.price = req.body.price || product.price;
      product.category = req.body.category || product.category;
      product.brand = req.body.brand || product.brand;
      product.image = req.body.image || product.image;
      product.sizes = req.body.sizes || product.sizes;
      product.stock = req.body.stock !== undefined ? req.body.stock : product.stock;
      product.rating = req.body.rating !== undefined ? req.body.rating : product.rating;
      product.reviews = req.body.reviews !== undefined ? req.body.reviews : product.reviews;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};