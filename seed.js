require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Store = require('./src/models/Store');

const seedDatabase = async () => {
    try {
        // console.log("mongo db uri",process.env.MONGODB_URI);
        await mongoose.connect('mongodb://localhost:27017/cashback_db', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        // Clear existing data
        await User.deleteMany({});
        await Store.deleteMany({});

        // Seed users
        const users =await User.create([
            { name: 'user1', email: 'user1@gmail.com', phone: '7896541230' },
            { name: 'user2', email: 'user2@gmail.com', phone: '7896541231' },
            { name: 'user3', email: 'user3@gmail.com', phone: '7896541232' },
            { name: 'user4', email: 'user4@gmail.com', phone: '7896541233' },
        ]);

        // Seed stores
        const stores = await Store.create([
            { name: 'Store 1',category: 'Grocery',cashbackRate:5, isActive:true },
            { name: 'Store 2',category: 'Electronics',cashbackRate:10, isActive:true },
            { name: 'Store 3',category: 'Clothing',cashbackRate:7, isActive:true },
            { name: 'Store 4',category: 'Books',cashbackRate:8, isActive:true },
            ]);

        users.forEach(user => console.log(`Created user: ${user.name} (${user._id})`));
        stores.forEach(store => console.log(`Created store: ${store.name} (${store._id}(${store.cashbackRate}% cashback))`));
        console.log('Database seeded successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();