const supabase = require('../config/supabase');

exports.getMenuItems = async (req, res) => {
    try {
        const { data: menu, error } = await supabase
            .from('menu')
            .select('*')
            .order('id', { ascending: true });
            
        if (error) throw error;
        res.json({ success: true, data: menu });
    } catch (err) {
        console.error('Error fetching menu items:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch menu items' });
    }
};

exports.addMenuItem = async (req, res) => {
    try {
        const { name, price, category, image, description } = req.body;
        
        if (!name || !price || !category) {
            return res.status(400).json({ success: false, error: 'Missing required menu fields' });
        }

        const { data: newItem, error } = await supabase
            .from('menu')
            .insert([{
                name,
                price: parseFloat(price),
                category,
                image: image || '',
                description: description || ''
            }])
            .select()
            .single();
            
        if (error) throw error;
        
        res.status(201).json({ success: true, data: newItem });
    } catch (err) {
        console.error('Error adding menu item:', err.message);
        res.status(500).json({ success: false, error: 'Failed to add menu item' });
    }
};

exports.updateMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, category, image, description } = req.body;
        
        const updates = {};
        if (name !== undefined) updates.name = name;
        if (price !== undefined) updates.price = parseFloat(price);
        if (category !== undefined) updates.category = category;
        if (image !== undefined) updates.image = image;
        if (description !== undefined) updates.description = description;

        const { data: updatedItem, error } = await supabase
            .from('menu')
            .update(updates)
            .eq('id', parseInt(id))
            .select()
            .single();

        if (error || !updatedItem) {
            return res.status(404).json({ success: false, error: 'Item not found or update failed' });
        }
        
        res.json({ success: true, data: updatedItem });
    } catch (err) {
        console.error('Error updating menu item:', err.message);
        res.status(500).json({ success: false, error: 'Failed to update menu item' });
    }
};

exports.deleteMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        
        const { error } = await supabase
            .from('menu')
            .delete()
            .eq('id', parseInt(id));
            
        if (error) throw error;
        
        res.json({ success: true, data: { message: 'Item deleted' } });
    } catch (err) {
        console.error('Error deleting menu item:', err.message);
        res.status(500).json({ success: false, error: 'Failed to delete menu item' });
    }
};

exports.getMenuCount = async () => {
    try {
        const { count, error } = await supabase
            .from('menu')
            .select('*', { count: 'exact', head: true });
        if (error) throw error;
        return count || 0;
    } catch (err) {
        console.error('Error fetching menu count:', err.message);
        return 0;
    }
};
