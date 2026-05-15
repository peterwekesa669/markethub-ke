const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// ========== PRODUCTS WITH REAL IMAGES ==========
const products = [
    { 
        id: 1, 
        name: "iPhone 15 Pro", 
        price: 125000, 
        oldPrice: 145000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300",
        vendor: "Apple Store", 
        rating: 4.8, 
        reviews: 234,
        discount: 14,
        description: "Latest iPhone with A17 Pro chip, titanium design, and amazing camera system."
    },
    { 
        id: 2, 
        name: "Samsung Galaxy S24", 
        price: 115000, 
        oldPrice: 135000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300",
        vendor: "Samsung KE", 
        rating: 4.7, 
        reviews: 189,
        discount: 15,
        description: "AI-powered smartphone with incredible zoom camera and all-day battery."
    },
    { 
        id: 3, 
        name: "MacBook Pro M3", 
        price: 245000, 
        oldPrice: 275000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300",
        vendor: "Apple Store", 
        rating: 4.9, 
        reviews: 567,
        discount: 11,
        description: "Supercharged by M3 chip, 18-hour battery life, stunning Liquid Retina display."
    },
    { 
        id: 4, 
        name: "Sony WH-1000XM5", 
        price: 35000, 
        oldPrice: 45000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300",
        vendor: "Sony KE", 
        rating: 4.9, 
        reviews: 892,
        discount: 22,
        description: "Industry-leading noise cancellation, 30-hour battery life, premium sound quality."
    },
    { 
        id: 5, 
        name: "Nike Air Max", 
        price: 12500, 
        oldPrice: 18000, 
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
        vendor: "Nike KE", 
        rating: 4.7, 
        reviews: 456,
        discount: 31,
        description: "Comfortable running shoes with Air Max cushioning technology."
    },
    { 
        id: 6, 
        name: "Apple Watch Ultra", 
        price: 95000, 
        oldPrice: 110000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300",
        vendor: "Apple Store", 
        rating: 4.8, 
        reviews: 345,
        discount: 14,
        description: "Most rugged Apple Watch, 36-hour battery, precision GPS, action button."
    },
    { 
        id: 7, 
        name: "Samsung 65-inch TV", 
        price: 145000, 
        oldPrice: 175000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300",
        vendor: "Samsung KE", 
        rating: 4.8, 
        reviews: 234,
        discount: 17,
        description: "4K QLED smart TV with Quantum Dot technology and built-in Alexa."
    },
    { 
        id: 8, 
        name: "PlayStation 5", 
        price: 75000, 
        oldPrice: 85000, 
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=300",
        vendor: "Sony KE", 
        rating: 4.9, 
        reviews: 890,
        discount: 12,
        description: "Ultra-high speed SSD, 4K gaming, haptic feedback, adaptive triggers."
    },
    { 
        id: 9, 
        name: "Dyson Vacuum", 
        price: 65000, 
        oldPrice: 85000, 
        category: "Home",
        image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=300",
        vendor: "Dyson KE", 
        rating: 4.7, 
        reviews: 123,
        discount: 24,
        description: "Powerful cordless vacuum with 60-minute run time and HEPA filtration."
    },
    { 
        id: 10, 
        name: "DJI Drone", 
        price: 120000, 
        oldPrice: 150000, 
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=300",
        vendor: "DJI Kenya", 
        rating: 4.9, 
        reviews: 167,
        discount: 20,
        description: "4K camera drone with 40-minute flight time and obstacle avoidance."
    },
    { 
        id: 11, 
        name: "Adidas Backpack", 
        price: 4500, 
        oldPrice: 6500, 
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
        vendor: "Adidas KE", 
        rating: 4.5, 
        reviews: 345,
        discount: 31,
        description: "Durable laptop backpack with multiple compartments and padded straps."
    },
    { 
        id: 12, 
        name: "Coffee Maker", 
        price: 12000, 
        oldPrice: 18000, 
        category: "Home",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300",
        vendor: "HomePlus", 
        rating: 4.6, 
        reviews: 456,
        discount: 33,
        description: "Programmable coffee maker with thermal carafe and brew strength control."
    }
];

// ========== CATEGORIES ==========
const categories = [
    { id: 1, name: "All Products", icon: "🛍️", count: 12 },
    { id: 2, name: "Electronics", icon: "📱", count: 7 },
    { id: 3, name: "Fashion", icon: "👕", count: 2 },
    { id: 4, name: "Home", icon: "🏠", count: 2 },
    { id: 5, name: "Gaming", icon: "🎮", count: 1 }
];

// ========== USERS ==========
const users = [
    { id: 1, name: "Demo User", email: "demo@markethub.com", password: "123456", phone: "0712345678", address: "Nairobi, Kenya" }
];

// ========== ORDERS ==========
const orders = [];
let nextOrderId = 1;

console.log('\n========================================');
console.log('🏪 MARKET HUB KE - E-COMMERCE PLATFORM');
console.log('========================================');
console.log('🔐 DEMO LOGIN:');
console.log('   Email: demo@markethub.com');
console.log('   Password: 123456');
console.log('========================================\n');

// ========== API ROUTES ==========

// Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, phone: user.phone, address: user.address } });
    } else {
        res.status(401).json({ error: 'Invalid email or password' });
    }
});

// Get products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    res.json(product);
});

// Get categories
app.get('/api/categories', (req, res) => {
    res.json(categories);
});

// Place order
app.post('/api/orders', (req, res) => {
    const { userId, items, total, shippingAddress, paymentMethod } = req.body;
    const order = {
        id: nextOrderId++,
        userId,
        items,
        total,
        shippingAddress,
        paymentMethod,
        status: 'pending',
        date: new Date().toLocaleString(),
        tracking: 'ORD-' + Date.now()
    };
    orders.push(order);
    res.json({ success: true, orderId: order.id, tracking: order.tracking });
});

// Get user orders
app.get('/api/orders/:userId', (req, res) => {
    const userOrders = orders.filter(o => o.userId == req.params.userId);
    res.json(userOrders);
});

// Serve HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`📱 MARKET HUB RUNNING: http://localhost:${PORT}`);
    console.log('========================================\n');
});