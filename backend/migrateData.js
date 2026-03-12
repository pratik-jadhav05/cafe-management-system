const fs = require('fs');
const path = require('path');
const supabase = require('./config/supabase');

const DATA_FILE = path.join(__dirname, 'data', 'data.json');

async function migrateData() {
    console.log('Starting data migration to Supabase...');
    
    if (!fs.existsSync(DATA_FILE)) {
        console.error('Data file not found!');
        return;
    }

    const rawData = fs.readFileSync(DATA_FILE, 'utf8');
    const store = JSON.parse(rawData);

    try {
        // 1. Migrate Users
        if (store.users && store.users.length > 0) {
            console.log(`Migrating ${store.users.length} users...`);
            const usersToInsert = store.users.map(u => ({
                id: u.id,
                username: u.username,
                email: u.email || null,
                passwordHash: u.passwordHash,
                role: u.role || 'user'
            }));
            
            const { error } = await supabase.from('users').upsert(usersToInsert);
            if (error) throw error;
            console.log('Users migrated successfully.');
        }

        // 2. Migrate Menu
        if (store.menu && store.menu.length > 0) {
            console.log(`Migrating ${store.menu.length} menu items...`);
            const menuToInsert = store.menu.map(m => ({
                id: m.id,
                name: m.name,
                price: m.price,
                category: m.category,
                image: m.image,
                description: m.description,
                createdAt: m.createdAt || new Date().toISOString()
            }));

            const { error } = await supabase.from('menu').upsert(menuToInsert);
            if (error) throw error;
            console.log('Menu migrated successfully.');
        }

        // 3. Migrate Orders
        if (store.orders && store.orders.length > 0) {
            console.log(`Migrating ${store.orders.length} orders...`);
            const ordersToInsert = store.orders.map(o => ({
                id: o.id,
                userId: o.userId,
                items: o.items, // JSONB handles stringification
                total: o.total,
                status: o.status,
                order_date: o.order_date || new Date().toISOString()
            }));

            const { error } = await supabase.from('orders').upsert(ordersToInsert);
            if (error) throw error;
            console.log('Orders migrated successfully.');
        }

        // 4. Migrate Activity Logs
        if (store.activityLog && store.activityLog.length > 0) {
            console.log(`Migrating ${store.activityLog.length} activity logs...`);
            const logsToInsert = store.activityLog.map(l => ({
                message: l.message,
                timestamp: l.timestamp || new Date().toISOString()
            }));
            // Ignoring 'id' from JSON to prevent bigserial sequence issues
            const { error } = await supabase.from('activity_logs').insert(logsToInsert);
            if (error) throw error;
            console.log('Activity logs migrated successfully.');
        }

        // 5. Migrate Notifications
        if (store.notifications && store.notifications.length > 0) {
            console.log(`Migrating ${store.notifications.length} notifications...`);
            const notifsToInsert = store.notifications.map(n => ({
                message: n.message,
                read: n.read || false,
                timestamp: n.timestamp || new Date().toISOString()
            }));
            // Ignoring 'id' from JSON to prevent bigserial sequence issues
            const { error } = await supabase.from('notifications').insert(notifsToInsert);
            if (error) throw error;
            console.log('Notifications migrated successfully.');
        }

        console.log('✅ ALL DATA MIGRATED SUCCESSFULLY!');

    } catch (error) {
        console.error('❌ Error during migration:', error);
    }
}

migrateData();
