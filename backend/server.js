const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const menuController = require('./controllers/menuController');
const orderController = require('./controllers/orderController');
const supabase = require('./config/supabase');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '20mb' }));
app.use(bodyParser.urlencoded({ limit: '20mb', extended: true }));

const { authMiddleware } = require('./middleware/authMiddleware');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', authMiddleware, menuRoutes);
app.use('/api/orders', authMiddleware, orderRoutes);

// User specific orders
app.get('/api/users/:id/orders', authMiddleware, orderController.getUserOrders);

// Dashboard Stats (Protected)
app.get('/api/dashboard/stats', authMiddleware, async (req, res) => {
    try {
        const menuCount = await menuController.getMenuCount();
        const orderStats = await orderController.getOrderStats();
        res.json({
            success: true,
            data: {
                availableMenuItems: menuCount,
                ...orderStats
            }
        });
    } catch (err) {
        console.error('Stats Error:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch dashboard stats' });
    }
});

// Admin Activity Log & Notifications
app.get('/api/dashboard/activity', authMiddleware, async (req, res) => {
    try {
        // Only return latest 10
        const { data, error } = await supabase
            .from('activity_logs')
            .select('*')
            .order('timestamp', { ascending: false })
            .limit(10);
            
        if (error) throw error;
        res.json({ success: true, data });
    } catch (err) {
        console.error('Activity Error:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch activity logs' });
    }
});

app.get('/api/dashboard/notifications', authMiddleware, async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('notifications')
            .select('*')
            .order('timestamp', { ascending: false })
            .limit(10);
            
        if (error) throw error;
        res.json({ success: true, data });
    } catch (err) {
        console.error('Notifications Error:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch notifications' });
    }
});

app.put('/api/dashboard/notifications/mark-read', authMiddleware, async (req, res) => {
    try {
        const { error } = await supabase
            .from('notifications')
            .update({ read: true })
            .eq('read', false);
            
        if (error) throw error;
        res.json({ success: true, message: 'Notifications marked as read' });
    } catch (err) {
        console.error('Mark Read Error:', err.message);
        res.status(500).json({ success: false, error: 'Failed to update notifications' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
