const express = require('express');
const app = express();

const connectDB = require('./Config/Database');
const userRoutes = require('./Routes/UserRoutes');
require('dotenv').config();

//connect to database
connectDB();

//middleware
app.use(express.json());

//routes
app.use('/api/users', userRoutes);

//start server
const PORT = process.env.PORT || 4050;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});