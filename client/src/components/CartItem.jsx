import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg">
      {/* Image */}
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-lg"
      />

      {/* Details */}
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{item.brand}</p>
        {item.selectedSize && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Size: {item.selectedSize}
          </p>
        )}
        <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">
          Rp {item.price.toLocaleString('id-ID')}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => updateQuantity(item._id, item.selectedSize, item.quantity - 1)}
          className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          <Minus className="w-4 h-4 text-gray-700 dark:text-gray-300" />
        </button>
        <span className="font-semibold text-gray-900 dark:text-white w-8 text-center">
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item._id, item.selectedSize, item.quantity + 1)}
          className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          <Plus className="w-4 h-4 text-gray-700 dark:text-gray-300" />
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeFromCart(item._id, item.selectedSize)}
        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
};

export default CartItem;