/**
 * Seed Script — Populates MongoDB Atlas with demo data
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Shop = require('./models/Shop');
const Food = require('./models/Food');
const Order = require('./models/Order');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing data
    await User.deleteMany({});
    await Shop.deleteMany({});
    await Food.deleteMany({});
    await Order.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const users = await User.insertMany([
      {
        name: 'Alex Customer',
        email: 'alex@example.com',
        password: hashedPassword,
        role: 'customer',
        phone: '+1234567890',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      },
      {
        name: 'Burger Joint Owner',
        email: 'owner@burgerjoint.com',
        password: hashedPassword,
        role: 'shop',
        phone: '+1987654321',
      },
      {
        name: 'Sam Rider',
        email: 'sam@rider.com',
        password: hashedPassword,
        role: 'rider',
        phone: '+1122334455',
        avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=150&q=80',
      },
      {
        name: 'Admin User',
        email: 'admin@foodgo.com',
        password: hashedPassword,
        role: 'admin',
        phone: '+1000000000',
      },
    ]);
    console.log('👤 Created users');

    const [customer, shopOwner, rider, admin] = users;

    // Create Shops
    const shops = await Shop.insertMany([
      {
        ownerId: shopOwner._id,
        shopName: 'The Burger Joint',
        description: 'Premium handcrafted burgers and loaded fries.',
        location: { lat: 40.7128, lng: -74.006, address: '123 Burger St, NY' },
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        status: 'open',
        rating: 4.8,
        deliveryTime: '20-35 min',
        tags: ['Burgers', 'American', 'Fast Food'],
      },
      {
        ownerId: shopOwner._id,
        shopName: 'Sushi Master',
        description: 'Authentic Japanese sushi and sashimi.',
        location: { lat: 40.7138, lng: -74.007, address: '456 Roll Ave, NY' },
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
        status: 'open',
        rating: 4.9,
        deliveryTime: '30-45 min',
        tags: ['Sushi', 'Japanese', 'Healthy'],
      },
      {
        ownerId: shopOwner._id,
        shopName: 'Pizza Heaven',
        description: 'Wood-fired Neapolitan pizzas.',
        location: { lat: 40.7118, lng: -74.005, address: '789 Slice Blvd, NY' },
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
        status: 'open',
        rating: 4.6,
        deliveryTime: '25-40 min',
        tags: ['Pizza', 'Italian'],
      },
    ]);
    console.log('🏪 Created shops');

    const [burgerShop, sushiShop, pizzaShop] = shops;

    // Create Foods
    const foods = await Food.insertMany([
      {
        shopId: burgerShop._id,
        name: 'Classic Cheeseburger',
        description: 'Double beef patty, cheddar, lettuce, tomato, house sauce.',
        price: 12.99,
        category: 'Burgers',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
        availability: true,
      },
      {
        shopId: burgerShop._id,
        name: 'Truffle Fries',
        description: 'Crispy fries tossed in truffle oil and parmesan.',
        price: 6.99,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=500&q=80',
        availability: true,
      },
      {
        shopId: sushiShop._id,
        name: 'Spicy Tuna Roll',
        description: 'Fresh tuna, spicy mayo, cucumber.',
        price: 14.5,
        category: 'Rolls',
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80',
        availability: true,
      },
      {
        shopId: pizzaShop._id,
        name: 'Margherita Pizza',
        description: 'San Marzano tomatoes, fresh mozzarella, basil.',
        price: 16.0,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
        availability: true,
      },
    ]);
    console.log('🍔 Created foods');

    const [burger, fries, tuna, pizza] = foods;

    // Create Orders
    await Order.insertMany([
      {
        customerId: customer._id,
        shopId: burgerShop._id,
        riderId: rider._id,
        items: [
          { foodId: burger._id, name: burger.name, price: burger.price, quantity: 2, image: burger.image },
          { foodId: fries._id, name: fries.name, price: fries.price, quantity: 1, image: fries.image },
        ],
        totalAmount: 32.97,
        paymentStatus: 'paid',
        orderStatus: 'preparing',
        customerLocation: { lat: 40.715, lng: -74.01, address: '100 Main St, Apt 4B' },
      },
      {
        customerId: customer._id,
        shopId: sushiShop._id,
        items: [
          { foodId: tuna._id, name: tuna.name, price: tuna.price, quantity: 1, image: tuna.image },
        ],
        totalAmount: 14.5,
        paymentStatus: 'paid',
        orderStatus: 'delivered',
        customerLocation: { lat: 40.715, lng: -74.01, address: '100 Main St, Apt 4B' },
      },
    ]);
    console.log('📦 Created orders');

    console.log('\n🎉 Seed completed successfully!');
    console.log('Demo accounts (all use password: password123):');
    console.log('  Customer: alex@example.com');
    console.log('  Shop:     owner@burgerjoint.com');
    console.log('  Rider:    sam@rider.com');
    console.log('  Admin:    admin@foodgo.com');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDB();
