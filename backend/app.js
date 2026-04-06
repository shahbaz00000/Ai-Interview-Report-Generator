require('dotenv').config();

// external imports
const express = require('express');
const app = express();
const cors = require('cors');

// internal imports
const userRouter = require('./routes/userModel');
const connectDB = require('./config/db');
const generateNewContent = require('./services/aiService');
const {resume, selfDescription, jobDescription} = require("./services/temp");
const generateInterviewReport = require('./services/aiService');


// Connect to MongoDB
connectDB();

// generate interview report
generateNewContent(resume, selfDescription, jobDescription);

 
// middleware 
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', userRouter);


// test Routes
app.get('/api/test', (req, res) => {
    console.log("Test route hit");
    res.send({ message: 'Test route is working!' });
})
const port = process.env.PORT || 5000;
// server is stearted on port 300 
app.listen(port, () => {
    console.log('Server is running on port 3000');
});