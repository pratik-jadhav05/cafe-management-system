const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_FILE = path.join(__dirname, 'data', 'data.json');

const seedData = async () => {
    console.log('Seeding initial data...');

    const adminPasswordHash = await bcrypt.hash('admin123', 10);
    const userPasswordHash = await bcrypt.hash('testuser123', 10);

    const initialData = {
        users: [
            { id: 1, username: 'admin', email: 'admin@velvetroast.com', passwordHash: adminPasswordHash, role: 'admin' },
            { id: 2, username: 'testuser', email: 'user@velvetroast.com', passwordHash: userPasswordHash, role: 'user' }
        ],
        menu: [
            { id: 1, name: 'Espresso', price: 120, category: 'Drink', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Strong, concentrated coffee' },
            { id: 2, name: 'Iced Caramel Latte', price: 180, category: 'Drink', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Chilled espresso with milk and caramel' },
            { id: 3, name: 'Vanilla Cold Brew', price: 190, category: 'Drink', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Slow-steeped cold brew with vanilla sweet cream' },
            { id: 4, name: 'Hazelnut Cappuccino', price: 170, category: 'Drink', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Espresso with steamed milk and hazelnut syrup' },
            { id: 5, name: 'Matcha Latte', price: 200, category: 'Drink', image: 'https://images.unsplash.com/photo-1515823662415-e0fd0d981880?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Premium grade matcha green tea with steamed milk' },
            { id: 6, name: 'Affogato', price: 220, category: 'Food', image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Vanilla bean gelato drowned in hot espresso' },
            { id: 7, name: 'Blueberry Muffin', price: 140, category: 'Food', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Freshly baked muffin bursting with blueberries' },
            { id: 8, name: 'Chocolate Croissant', price: 160, category: 'Food', image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Buttery, flaky pastry filled with dark chocolate' },
            { id: 9, name: 'Almond Croissant', price: 180, category: 'Food', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Twice-baked croissant filled with sweet almond cream' }
        ],
        orders: [
            { id: 1, userId: 2, items: [{id: 1, name: 'Espresso', price: 120, quantity: 2}], total: 240, status: 'completed', order_date: new Date(Date.now() - 86400000).toISOString() }, // Yesterday
            { id: 2, userId: 2, items: [{id: 7, name: 'Blueberry Muffin', price: 140, quantity: 1}], total: 140, status: 'preparing', order_date: new Date().toISOString() }, // Today
            { id: 3, userId: 2, items: [{id: 5, name: 'Matcha Latte', price: 200, quantity: 1}, {id: 8, name: 'Chocolate Croissant', price: 160, quantity: 1}], total: 360, status: 'pending', order_date: new Date().toISOString() } // Today
        ],
        activityLog: [
            { id: 1, message: 'Seeded initial system data', timestamp: new Date().toISOString() },
            { id: 2, message: 'Order #3 status changed to pending', timestamp: new Date().toISOString() },
            { id: 3, message: 'Order #2 status changed to preparing', timestamp: new Date().toISOString() }
        ],
        notifications: [
            { id: 1, message: 'Order #3 is now pending', read: false, timestamp: new Date().toISOString() },
            { id: 2, message: 'Order #2 is now preparing', read: false, timestamp: new Date().toISOString() }
        ]
    };

    // Make sure data directory exists
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
    console.log('Seeding completed. Data saved to:', DATA_FILE);
};

seedData().catch(console.error);
