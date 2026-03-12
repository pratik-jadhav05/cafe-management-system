const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', menuController.getMenuItems);
router.post('/', requireAdmin, menuController.addMenuItem);
router.put('/:id', requireAdmin, menuController.updateMenuItem);
router.delete('/:id', requireAdmin, menuController.deleteMenuItem);

module.exports = router;
