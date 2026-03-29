const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validateRegistration, validateLogin } = require('../utils/validators');

router.post('/register', [validateRegistration], authController.register);
router.post('/login', [validateLogin], authController.login);

module.exports = router;
