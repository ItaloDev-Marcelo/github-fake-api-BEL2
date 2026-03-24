const express = require('express');
const router = express.Router();
const {authMiddleware} = require('../middleware/auth-middleware');

router.get('/home', authMiddleware, (req,res) => {
    const {username,userId, role} = req.userInfo;
    res.status(201).json({
        success: 'welcome to github',
        user: {
            _id: userId,
            username,
            role
        }
    })
})

module.exports = router;