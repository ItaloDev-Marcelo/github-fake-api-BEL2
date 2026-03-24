const mongoose = require('mongoose');

const connectToDb = async () => {
    try {
       await mongoose.connect(process.env.MONGO_URI)
       console.log('connect to mongoDb successfully!')
    }catch(e) {
        console.log(e)
        console.log('Some error ocurred on MongoDB')
        process.exit(1)
    }
}

module.exports = connectToDb 