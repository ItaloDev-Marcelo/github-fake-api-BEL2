require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const connectToDb = require('./database/db');
const authRoute = require('./routes/auth-route')
const adminRoute = require('./routes/admin-route')
const homeRoute = require('./routes/home-route')
connectToDb()

app.use(express.json());
app.use('/api/auth',authRoute)
app.use('/api/admin',adminRoute)
app.use('/api/home',homeRoute)



app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})