const User = require('../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const registerController = async (req,res) => {
   try {
     const {username,email,password,role} = req.body;

     const userCheck =  await User.findOne({$or: [{username}, {email}],});
     if(userCheck) {
        return res.status(400).json({
            success: false,
            message: 'User already exists with same username or email, Please try again with a different username or email'
        })
     }

     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password, salt);

     const newlyCreatePassword = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'user',
     })

     await newlyCreatePassword.save();
    
     if(newlyCreatePassword) {
        return res.status(201).json({
         sucess:true,
         message: 'User register successfully'
        })
     }else {
        res.status(404).json({
         success: false,
         message: 'unable to register a user, please try again'
        })
     }

   }catch(e) {
    console.log(e)
      res.status(500).json({
      success: false,
      message: "Some error occured! Please try again later.",
    });
   }
}

const loginController = async  (req,res) => {
   try {
    const {username, password} = req.body;
    const user = await User.findOne({username})
    if(!user) {
      return res.status(400).json({
         sucess: false,
         message: 'User not found, please try again'
      })
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password)
    
    
    if(!isPasswordMatch)  {
       return res.status(400).json({
          sucess: false,
          message: 'Invalid credentials'
         })
    }
    
    const accessToken = jwt.sign({
      userId: user._id,
      username: username,
      role: user.role | 'user'
    }, process.env.JWT_SECRET_KEY, {expiresIn: '30m'})

    res.status(201).json({
      sucess: true,
      message: 'User logged successfully, please save your token AccessKey',
      accessToken
    })


   }catch(e) {
    console.log(e)
  res.status(500).json({
      success: false,
      message: "Some error occured! Please try again later.",
    });
   }
}

const changePasswordController = async  (req,res) => {
   try {
     const userID = req.userInfo.userId;
     const {oldPassword, newPassword} = req.body;

     const user = await User.findById(userID);

     if(!user) {
        return res.status(400).json({
         sucess: false,
         message: 'User not found'
        })
     }

     const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);

     if(!isPasswordMatch) {
        return res.status(400).json({
         sucess: false,
         message: 'old password not correct, please try again '
        })
     }

     const salt = await bcrypt.genSalt(10);
     const newHashedPassword = await bcrypt.hash(newPassword, salt)
 
     user.password = newHashedPassword
     await user.save()

     res.status(200).json({
      sucess: true,
      message: 'Password updated successfully'
     })

   }catch(e) {
    console.log(e)
     res.status(500).json({
      success: false,
      message: "Some error occured! Please try again later.",
    });
   }
}

module.exports = {
    registerController,
    loginController,
    changePasswordController
}