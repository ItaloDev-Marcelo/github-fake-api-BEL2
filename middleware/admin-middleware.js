
const isAdminMiddleware = async (req,res,next) => {
    const adminUser = req.body.role;
    if(adminUser !== 'admin') {
        return res.status(400).json({
            sucess: false,
            message: 'Access denied. Admins only'
        })
    }
    next()
}

module.exports = isAdminMiddleware