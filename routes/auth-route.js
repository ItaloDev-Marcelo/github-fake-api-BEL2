const express = require('express');
const {registerController,loginController,changePasswordController} = require('../controller/auth-controller')
const authMiddleware = require('../middleware/auth-middleware')
const router = express.Router();

router.post('/register', registerController);
router.post('/login',loginController);
router.post('/reset',authMiddleware, changePasswordController)

module.exports = router