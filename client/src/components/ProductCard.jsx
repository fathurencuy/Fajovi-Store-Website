import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, product.sizes[0]);
  };

  return (
    <Link to={`/product/${product._id}`} className="group">
      <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-all duration-300">
        {/* Image */}
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-black dark:bg-white text-white dark:text-black px-3 py-1 text-xs font-semibold rounded-full">
            {product.category}
          </div>
          {product.stock < 10 && product.stock > 0 && (
            <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-xs font-semibold rounded-full">
              Stock: {product.stock}
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">OUT OF STOCK</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="mb-2">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-black dark:fill-white text-black dark:text-white" />
              <span className="ml-1 text-sm font-medium text-gray-900 dark:text-white">
                {product.rating}
              </span>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Size: {product.sizes[0]}-{product.sizes[product.sizes.length - 1]}
              </p>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="p-3 bg-black dark:bg-white text-white dark:text-black rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
              title="Add to Cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;