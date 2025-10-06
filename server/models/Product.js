import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true,
        },
            description: {
            type: String,
            required: [true, 'Product description is required'],
        },
            price: {
            type: Number,
            required: [true, 'Product price is required'],
            min: [0, 'Price cannot be negative'],
        },
            category: {
            type: String,
            required: [true, 'Category is required'],
            enum: ['Running', 'Casual', 'Sneakers', 'Sports', 'Formal'],
        },
            brand: {
            type: String,
            required: [true, 'Brand is required'],
        },
            image: {
            type: String,
            required: [true, 'Product image is required'],
        },
            sizes: {
            type: [Number],
            required: [true, 'Sizes are required'],
            validate: {
                validator: function (v) {
                return v && v.length > 0;
            },
            message: 'At least one size must be provided',
          },
        },
            stock: {
            type: Number,
            required: [true, 'Stock is required'],
            min: [0, 'Stock cannot be negative'],
            default: 0,
        },
            rating: {
            type: Number,
            default: 0,
            min: [0, 'Rating cannot be less than 0'],
            max: [5, 'Rating cannot be more than 5'],
        },
            reviews: {
            type: Number,
            default: 0,
            min: [0, 'Reviews cannot be negative'],
        },
    },
    {
        timestamps: true,
    }
);

// Penambahan 
const Product = mongoose.model('Product', productSchema);
export default Product;