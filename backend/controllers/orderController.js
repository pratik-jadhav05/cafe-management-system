const supabase = require('../config/supabase');

exports.getOrders = async (req, res) => {
    try {
        let query = supabase.from('orders').select('*').order('order_date', { ascending: false });
        
        // If Admin, return all orders. If standard user, only return their own.
        if (!req.user || req.user.role !== 'admin') {
            const userId = req.user ? req.user.id : null;
            if (!userId) return res.status(401).json({ success: false, error: 'Unauthorized' });
            query = query.eq('userId', userId);
        }

        const { data: orders, error } = await query;
        if (error) throw error;
        
        res.json({ success: true, data: orders });
    } catch (err) {
        console.error('Error fetching orders:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch orders' });
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Security layer: Users only see their own, Admin sees any
        if (req.user && req.user.role !== 'admin' && req.user.id !== parseInt(id)) {
            return res.status(403).json({ success: false, error: 'Unauthorized to view these orders' });
        }

        const { data: userOrders, error } = await supabase
            .from('orders')
            .select('*')
            .eq('userId', parseInt(id))
            .order('order_date', { ascending: false });

        if (error) throw error;
        
        res.json({ success: true, data: userOrders });
    } catch (err) {
        console.error('Error fetching user orders:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch user orders' });
    }
};

exports.placeOrder = async (req, res) => {
    try {
        const { items, total, paymentMethod, transactionId } = req.body;
        
        if (!items || !items.length || typeof total !== 'number') {
            return res.status(400).json({ success: false, error: 'Invalid order structure' });
        }

        const userId = req.user ? req.user.id : null;
        
        const { data: newOrder, error: orderError } = await supabase
            .from('orders')
            .insert([{
                userId,
                items,
                total,
                status: 'pending',
                payment_method: paymentMethod || 'cash',
                transaction_id: transactionId || null
            }])
            .select()
            .single();
            
        if (orderError) throw orderError;
        
        // Log activity and notification
        await supabase.from('activity_logs').insert([{ message: `New order #${newOrder.id} placed` }]);
        await supabase.from('notifications').insert([{ message: `Order #${newOrder.id} received`, read: false }]);
        
        res.status(201).json({ success: true, data: newOrder });
    } catch (err) {
        console.error('Error placing order:', err.message);
        res.status(500).json({ success: false, error: 'Failed to place order' });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { status } = req.body;
        
        if (!['pending','preparing','completed','cancelled'].includes(status)) {
            return res.status(400).json({ success: false, error: 'Invalid status' });
        }

        const { data: order, error: orderError } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', id)
            .select()
            .single();
            
        if (orderError || !order) {
            return res.status(404).json({ success: false, error: 'Order not found or update failed' });
        }
        
        await supabase.from('activity_logs').insert([{ message: `Order #${id} status changed to ${status}` }]);
        await supabase.from('notifications').insert([{ message: `Order #${id} is now ${status}`, read: false }]);
        
        return res.json({ success: true, data: order });
    } catch (err) {
        console.error('Error updating order:', err.message);
        res.status(500).json({ success: false, error: 'Failed to update order' });
    }
};

exports.getOrderStats = async () => {
    try {
        const todayStr = new Date().toISOString().split('T')[0];
        
        // Instead of processing massive amounts of data in JS, doing a select helps,
        // but for larger apps you do aggregations in SQL or Views. We'll simulate it by fetching all orders (since menu/orders shouldn't be huge for demo scale).
        const { data: orders, error } = await supabase.from('orders').select('order_date, status, total');
        if (error) throw error;
        
        if (!orders) return { totalOrdersToday: 0, totalOrders: 0, activeOrders: 0, revenue: 0 };

        return {
            totalOrdersToday: orders.filter(o => o.order_date && o.order_date.startsWith(todayStr)).length,
            totalOrders: orders.length,
            activeOrders: orders.filter(o => o.status !== 'completed' && o.status !== 'cancelled').length,
            revenue: orders.reduce((sum, o) => sum + Number(o.total), 0)
        };
    } catch (err) {
        console.error('Error fetching order stats:', err.message);
        return { totalOrdersToday: 0, totalOrders: 0, activeOrders: 0, revenue: 0 };
    }
};
