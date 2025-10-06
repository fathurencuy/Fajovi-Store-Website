import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black dark:bg-white text-white dark:text-black border-t border-gray-800 dark:border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">FAJOVI STORE</h3>
            <p className="text-gray-400 dark:text-gray-600 text-sm">
              Premium shoe store dengan koleksi terlengkap dan kualitas terbaik untuk gaya hidup Anda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition text-sm">
                  Cart
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 dark:text-gray-600 text-sm">Running Shoes</li>
              <li className="text-gray-400 dark:text-gray-600 text-sm">Casual Shoes</li>
              <li className="text-gray-400 dark:text-gray-600 text-sm">Sneakers</li>
              <li className="text-gray-400 dark:text-gray-600 text-sm">Sports</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400 dark:text-gray-600 text-sm">
                <Mail className="w-4 h-4" />
                <span>info@fajovistore.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 dark:text-gray-600 text-sm">
                <Phone className="w-4 h-4" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 dark:text-gray-600 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-black transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-400 dark:text-gray-600 text-sm">
            &copy; 2025 Fajovi Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;