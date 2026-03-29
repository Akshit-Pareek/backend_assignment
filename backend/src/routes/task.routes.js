const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { validateTask } = require('../utils/validators');

router.post('/', [verifyToken, validateTask], taskController.createTask);
router.get('/', [verifyToken], taskController.getTasks);
router.get('/:id', [verifyToken], taskController.getTaskById);
router.put('/:id', [verifyToken], taskController.updateTask);
router.delete('/:id', [verifyToken], taskController.deleteTask);

module.exports = router;
