import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { Fade } from 'react-awesome-reveal';

const Home = () => {
  const [featuredPizzas, setFeaturedPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFeaturedPizzas = async () => {
      try {
        // In a real app, you would fetch featured pizzas from your API
        // const { data } = await axios.get('/api/pizzas/featured');
        // setFeaturedPizzas(data);
        
        // Mock data for now
        setTimeout(() => {
          setFeaturedPizzas([
            {
              _id: '1',
              name: 'Margherita',
              description: 'Classic delight with 100% real mozzarella cheese',
              price: 12.99,
              image: '/images/margherita.jpg',
              category: 'Veg',
              size: [
                { name: 'Small', price: 10.99 },
                { name: 'Medium', price: 12.99 },
                { name: 'Large', price: 15.99 },
              ],
            },
            {
              _id: '2',
              name: 'Pepperoni',
              description: 'Classic pepperoni with extra cheese and herbs',
              price: 14.99,
              image: '/images/pepperoni.jpg',
              category: 'Non-Veg',
              size: [
                { name: 'Small', price: 12.99 },
                { name: 'Medium', price: 14.99 },
                { name: 'Large', price: 17.99 },
              ],
            },
            {
              _id: '3',
              name: 'Veggie Supreme',
              description: 'Loaded with vegetables and cheese',
              price: 13.99,
              image: '/images/veggie-supreme.jpg',
              category: 'Veg',
              size: [
                { name: 'Small', price: 11.99 },
                { name: 'Medium', price: 13.99 },
                { name: 'Large', price: 16.99 },
              ],
            },
          ]);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching featured pizzas:', error);
        toast.error('Failed to load featured pizzas');
        setLoading(false);
      }
    };

    fetchFeaturedPizzas();
  }, []);

  const handleAddToCart = (pizza) => {
    addToCart(pizza, 'Medium');
    toast.success(`${pizza.name} added to cart!`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-red-600 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-red-600 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                  <span className="block">Delicious Pizza</span>
                  <span className="block text-red-200">Delivered To You</span>
                </h1>
                <p className="mt-3 text-base text-red-100 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Order your favorite pizza from our online store and get it delivered hot and fresh to your doorstep.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link
                      to="/menu"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-red-700 bg-white hover:bg-red-50 md:py-4 md:text-lg md:px-10"
                    >
                      Order Now
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link
                      to="/menu"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-700 hover:bg-red-800 md:py-4 md:text-lg md:px-10"
                    >
                      View Menu
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="/images/pizza-hero.jpg"
            alt="Delicious pizza"
          />
        </div>
      </div>

      {/* Featured Pizzas */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Our Featured Pizzas
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Handcrafted with love and the finest ingredients
            </p>
          </div>

          {loading ? (
            <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md animate-pulse">
                  <div className="h-48 bg-gray-200"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Fade cascade damping={0.1} className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPizzas.map((pizza) => (
                <div key={pizza._id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden">
                    <img
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                      src={pizza.image}
                      alt={pizza.name}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-semibold text-gray-900">{pizza.name}</h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {pizza.category}
                      </span>
                    </div>
                    <p className="mt-2 text-gray-600">{pizza.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">${pizza.price.toFixed(2)}</span>
                      <button
                        onClick={() => handleAddToCart(pizza)}
                        className="bg-red-600 text-white px-4 py-2 rounded-md font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Fade>
          )}

          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
            >
              View Full Menu
              <svg
                className="ml-2 -mr-1 w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">Why Choose Us</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              The Best Pizza Experience
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: 'Fresh Ingredients',
                  description: 'We use only the freshest and highest quality ingredients for our pizzas.',
                  icon: '🍅',
                },
                {
                  name: 'Fast Delivery',
                  description: 'Get your pizza delivered hot and fresh in under 30 minutes or it\'s free!',
                  icon: '🚚',
                },
                {
                  name: '24/7 Support',
                  description: 'Our customer support team is available round the clock to assist you.',
                  icon: '📞',
                },
                {
                  name: 'Custom Orders',
                  description: 'Customize your pizza with your favorite toppings and crust.',
                  icon: '🍕',
                },
                {
                  name: 'Loyalty Rewards',
                  description: 'Earn points with every order and get free pizzas and discounts.',
                  icon: '🏆',
                },
                {
                  name: 'Family Packs',
                  description: 'Special family-sized pizzas perfect for sharing with your loved ones.',
                  icon: '👨‍👩‍👧‍👦',
                },
              ].map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{feature.name}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-red-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to order?</span>
            <span className="block text-red-100">Start your order now.</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-red-200">
            Join thousands of satisfied customers who enjoy our delicious pizzas.
          </p>
          <Link
            to="/menu"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-red-600 bg-white hover:bg-red-50 sm:w-auto"
          >
            Order Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
