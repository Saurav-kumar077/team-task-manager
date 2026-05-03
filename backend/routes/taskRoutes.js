const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
  getDashboard
} = require('../controllers/taskController');

router.post('/', protect, createTask);
router.get('/dashboard', protect, getDashboard);
router.get('/:projectId', protect, getTasks);
router.put('/:id', protect, updateTaskStatus);
router.delete('/:id', protect, adminOnly, deleteTask);

module.exports = router;