import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import { Fade } from 'react-awesome-reveal';

const Menu = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedSize, setSelectedSize] = useState('Medium');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        // In a real app, you would fetch pizzas from your API
        // const { data } = await axios.get('/api/pizzas');
        // setPizzas(data);
        
        // Mock data for now
        setTimeout(() => {
          setPizzas([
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
              isAvailable: true,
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
              isAvailable: true,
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
              isAvailable: true,
            },
            {
              _id: '4',
              name: 'BBQ Chicken',
              description: 'Grilled chicken with BBQ sauce and red onions',
              price: 15.99,
              image: '/images/bbq-chicken.jpg',
              category: 'Non-Veg',
              size: [
                { name: 'Small', price: 13.99 },
                { name: 'Medium', price: 15.99 },
                { name: 'Large', price: 18.99 },
              ],
              isAvailable: true,
            },
            {
              _id: '5',
              name: 'Hawaiian',
              description: 'Ham, pineapple, and mozzarella cheese',
              price: 14.49,
              image: '/images/hawaiian.jpg',
              category: 'Non-Veg',
              size: [
                { name: 'Small', price: 12.49 },
                { name: 'Medium', price: 14.49 },
                { name: 'Large', price: 17.49 },
              ],
              isAvailable: true,
            },
            {
              _id: '6',
              name: 'Mushroom Truffle',
              description: 'Wild mushrooms, truffle oil, and fresh herbs',
              price: 16.99,
              image: '/images/mushroom-truffle.jpg',
              category: 'Veg',
              size: [
                { name: 'Small', price: 14.99 },
                { name: 'Medium', price: 16.99 },
                { name: 'Large', price: 19.99 },
              ],
              isAvailable: true,
            },
          ]);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching pizzas:', error);
        toast.error('Failed to load menu');
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  const handleAddToCart = (pizza) => {
    addToCart(pizza, selectedSize);
    toast.success(`${pizza.name} (${selectedSize}) added to cart!`);
  };

  const filteredPizzas = pizzas.filter(pizza => 
    categoryFilter === 'All' || pizza.category === categoryFilter
  );

  const sortedPizzas = [...filteredPizzas].sort((a, b) => {
    const priceA = a.size.find(s => s.name === selectedSize)?.price || a.price;
    const priceB = b.size.find(s => s.name === selectedSize)?.price || b.price;
    
    switch(sortBy) {
      case 'price-low':
        return priceA - priceB;
      case 'price-high':
        return priceB - priceA;
      case 'name':
        return a.name.localeCompare(b.name);
      default: // 'popular'
        return 0; // Default sorting
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-8">
            <div className="h-10 bg-gray-200 rounded w-1/3 mx-auto"></div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-200"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Our Menu
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Choose from our delicious selection of artisanal pizzas
          </p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="w-full sm:w-auto">
            <label htmlFor="category" className="sr-only">Category</label>
            <select
              id="category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
            >
              <option value="All">All Categories</option>
              <option value="Veg">Vegetarian</option>
              <option value="Non-Veg">Non-Vegetarian</option>
            </select>
          </div>
          
          <div className="w-full sm:w-auto">
            <label htmlFor="sort" className="sr-only">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
            >
              <option value="popular">Sort by: Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="w-full sm:w-auto">
            <label htmlFor="size" className="sr-only">Pizza Size</label>
            <select
              id="size"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
            >
              <option value="Small">Small</option>
              <option value="Medium">Medium</option>
              <option value="Large">Large</option>
            </select>
          </div>
        </div>

        {/* Pizza Grid */}
        {sortedPizzas.length > 0 ? (
          <Fade cascade damping={0.1} className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedPizzas.map((pizza) => {
              const sizePrice = pizza.size.find(s => s.name === selectedSize)?.price || pizza.price;
              
              return (
                <div key={pizza._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                      src={pizza.image}
                      alt={pizza.name}
                    />
                    {pizza.isAvailable ? (
                      <span className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        Available
                      </span>
                    ) : (
                      <span className="absolute top-2 right-2 bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-semibold text-gray-900">{pizza.name}</h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        {pizza.category}
                      </span>
                    </div>
                    <p className="mt-2 text-gray-600">{pizza.description}</p>
                    <div className="mt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-gray-900">${sizePrice.toFixed(2)}</span>
                          <span className="ml-2 text-sm text-gray-500">
                            {selectedSize}
                          </span>
                        </div>
                        <button
                          onClick={() => handleAddToCart(pizza)}
                          disabled={!pizza.isAvailable}
                          className={`px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors ${
                            pizza.isAvailable
                              ? 'bg-red-600 text-white hover:bg-red-700'
                              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {pizza.isAvailable ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Fade>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No pizzas found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
