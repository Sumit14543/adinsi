import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  Search, 
  Star, 
  Truck, 
  Shield, 
  Clock, 
  Heart, 
  ChevronRight,
  ShoppingBag,
  Users,
  Award,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const [timeOfDay, setTimeOfDay] = useState('');
  const [cartItems] = useState(3);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('Morning');
    else if (hour < 17) setTimeOfDay('Afternoon');
    else setTimeOfDay('Evening');
  }, []);

  const categories = [
    { id: 1, name: 'Fresh Vegetables', icon: '🥦', color: 'bg-green-50', count: 120 },
    { id: 2, name: 'Fruits', icon: '🍎', color: 'bg-red-50', count: 85 },
    { id: 3, name: 'Dairy & Eggs', icon: '🥚', color: 'bg-yellow-50', count: 45 },
    { id: 4, name: 'Meat & Seafood', icon: '🥩', color: 'bg-pink-50', count: 65 },
    { id: 5, name: 'Bakery', icon: '🥖', color: 'bg-amber-50', count: 32 },
    { id: 6, name: 'Beverages', icon: '🥤', color: 'bg-blue-50', count: 78 },
    { id: 7, name: 'Snacks', icon: '🍿', color: 'bg-purple-50', count: 95 },
    { id: 8, name: 'Household', icon: '🏠', color: 'bg-gray-50', count: 56 },
  ];

  const featuredProducts = [
    { id: 1, name: 'Organic Avocado', price: 2.99, originalPrice: 3.99, rating: 4.5, image: '🥑', tag: 'Fresh', category: 'Fruits' },
    { id: 2, name: 'Free Range Eggs', price: 4.99, originalPrice: 5.99, rating: 4.8, image: '🥚', tag: 'Sale', category: 'Dairy' },
    { id: 3, name: 'Whole Grain Bread', price: 3.49, originalPrice: 3.99, rating: 4.3, image: '🍞', tag: 'Popular', category: 'Bakery' },
    { id: 4, name: 'Fresh Salmon', price: 12.99, originalPrice: 15.99, rating: 4.7, image: '🐟', tag: 'Premium', category: 'Seafood' },
    { id: 5, name: 'Organic Milk', price: 4.49, originalPrice: 4.99, rating: 4.6, image: '🥛', tag: 'Fresh', category: 'Dairy' },
    { id: 6, name: 'Mixed Berries', price: 5.99, originalPrice: 6.99, rating: 4.4, image: '🫐', tag: 'Organic', category: 'Fruits' },
  ];

  const deals = [
    { id: 1, title: 'Buy 1 Get 1 Free', description: 'On selected bakery items', color: 'bg-red-500' },
    { id: 2, title: '30% Off', description: 'All organic vegetables', color: 'bg-green-500' },
    { id: 3, title: 'Free Delivery', description: 'Orders over $50', color: 'bg-blue-500' },
    { id: 4, title: 'Weekend Special', description: 'Fresh seafood discount', color: 'bg-purple-500' },
  ];

  const stats = [
    { icon: <ShoppingBag className="w-6 h-6" />, value: '10,000+', label: 'Products' },
    { icon: <Users className="w-6 h-6" />, value: '50,000+', label: 'Happy Customers' },
    { icon: <Truck className="w-6 h-6" />, value: '45 Min', label: 'Avg Delivery' },
    { icon: <Award className="w-6 h-6" />, value: '15 Years', label: 'Trusted Service' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Good {timeOfDay}! Fresh Groceries Delivered to Your Door
              </h1>
              <p className="text-xl mb-6 opacity-90">
                Get farm-fresh produce, pantry staples, and household essentials with free delivery in 45 minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow">
                  <input
                    type="text"
                    placeholder="Search for products, brands, or categories..."
                    className="w-full px-6 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <Search className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
                </div>
                <button className="bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  Search
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="text-6xl md:text-7xl">🛒</div>
                </div>
                <div className="absolute -top-2 -right-2 bg-white text-green-600 font-bold px-4 py-2 rounded-lg shadow-lg">
                  🎉 25% OFF
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2 text-green-600">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
              <p className="text-gray-600 mt-2">Fresh picks from every aisle</p>
            </div>
            <Link to="/categories" className="text-green-600 hover:text-green-700 font-semibold flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className={`${category.color} rounded-xl p-4 flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-200 group`}
              >
                <span className="text-3xl mb-2">{category.icon}</span>
                <span className="font-medium text-gray-900 text-center text-sm group-hover:text-green-600">
                  {category.name}
                </span>
                <span className="text-xs text-gray-500 mt-1">{category.count} items</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-600 mt-2">Best sellers this week</p>
            </div>
            <Link to="/products" className="text-green-600 hover:text-green-700 font-semibold flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 overflow-hidden">
                <div className="absolute top-3 left-3 z-10">
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${
                    product.tag === 'Fresh' ? 'bg-green-100 text-green-800' :
                    product.tag === 'Sale' ? 'bg-red-100 text-red-800' :
                    product.tag === 'Popular' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {product.tag}
                  </span>
                </div>
                <button className="absolute top-3 right-3 z-10 p-1.5 bg-white/80 rounded-full hover:bg-white">
                  <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
                </button>
                
                <div className="p-4 flex flex-col items-center">
                  <div className="text-5xl mb-4">{product.image}</div>
                  <div className="text-center">
                    <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                    <div className="flex items-center justify-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-300 text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Deals */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Today's Special Deals</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deals.map((deal) => (
              <div key={deal.id} className={`${deal.color} text-white rounded-xl p-6 transform hover:-translate-y-1 transition-transform duration-200`}>
                <h3 className="text-2xl font-bold mb-2">{deal.title}</h3>
                <p className="opacity-90 mb-4">{deal.description}</p>
                <button className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  Shop Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your groceries delivered in 45 minutes or less.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">Freshness guaranteed or your money back.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock customer service available.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to shop smarter?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Download our app for exclusive deals and faster checkout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
              <span className="text-2xl">📱</span>
              Download on App Store
            </button>
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
              <span className="text-2xl">🛒</span>
              Start Shopping Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;