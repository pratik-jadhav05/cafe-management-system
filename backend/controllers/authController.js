const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../config/supabase');

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check if user exists
        const { data: users, error: fetchError } = await supabase
            .from('users')
            .select('*')
            .eq('username', username)
            .limit(1);

        if (fetchError) throw fetchError;

        const user = users && users.length > 0 ? users[0] : null;

        if (!user) {
            return res.status(400).json({ success: false, error: 'Invalid credentials' });
        }

        // Validate password
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(400).json({ success: false, error: 'Invalid credentials' });
        }

        // Return jsonwebtoken with role
        const payload = {
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'velvet_roast_secret_key',
            { expiresIn: '3h' }, // Extended expiration for convenience
            (err, token) => {
                if (err) throw err;
                res.json({ 
                    success: true, 
                    data: { 
                        token, 
                        user: { id: user.id, username: user.username, role: user.role } 
                    } 
                });
            }
        );
    } catch (err) {
        console.error('Login error:', err.message);
        res.status(500).json({ success: false, error: 'Server Error during login' });
    }
};

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ success: false, error: 'Please provide username, email and password' });
        }

        // Check if user already exists
        const { data: existingUsers, error: checkError } = await supabase
            .from('users')
            .select('id')
            .eq('username', username)
            .limit(1);

        if (checkError) throw checkError;

        if (existingUsers && existingUsers.length > 0) {
            return res.status(400).json({ success: false, error: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Create user (default role is 'user')
        const { data: newUser, error: insertError } = await supabase
            .from('users')
            .insert([
                { username, email, passwordHash, role: 'user' }
            ])
            .select()
            .single();

        if (insertError) throw insertError;

        res.status(201).json({ 
            success: true, 
            data: { 
                message: 'User registered successfully', 
                user: { id: newUser.id, username: newUser.username, role: newUser.role } 
            } 
        });
    } catch (err) {
        console.error('Registration error:', err.message);
        res.status(500).json({ success: false, error: 'Server Error during registration' });
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { username } = req.body;
        
        if (!username) {
            return res.status(400).json({ success: false, error: 'Please provide a username' });
        }
        
        // This is a minimal demo. For production, you would add a resetToken column to Supabase users table.
        const { data: user, error } = await supabase
            .from('users')
            .select('id')
            .eq('username', username)
            .single();

        if (error || !user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        
        // Generate a 6-digit fake token
        const resetToken = Math.floor(100000 + Math.random() * 900000).toString();
        
        // Normally, save this resetToken to the DB
        
        res.status(200).json({ 
            success: true, 
            data: { 
                message: 'Reset instructions sent successfully.', 
                demo_reset_token: resetToken 
            } 
        });
    } catch (err) {
        console.error('Forgot password error:', err.message);
        res.status(500).json({ success: false, error: 'Server Error during forgot password request' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const { data: users, error } = await supabase
            .from('users')
            .select('id, username, email, role')
            .order('id', { ascending: true });

        if (error) throw error;
        res.json({ success: true, data: users });
    } catch (err) {
        console.error('Error fetching users:', err.message);
        res.status(500).json({ success: false, error: 'Failed to fetch users' });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = parseInt(id);

        // Delete associated orders first to avoid foreign key constraint violations
        const { error: ordersError } = await supabase
            .from('orders')
            .delete()
            .eq('userId', userId);

        if (ordersError) throw ordersError;

        // Now delete the user
        const { error: userError } = await supabase
            .from('users')
            .delete()
            .eq('id', userId);

        if (userError) throw userError;
        res.json({ success: true, message: 'User and their orders deleted successfully' });
    } catch (err) {
        console.error('Error deleting user:', err.message);
        res.status(500).json({ success: false, error: 'Failed to delete user' });
    }
};
