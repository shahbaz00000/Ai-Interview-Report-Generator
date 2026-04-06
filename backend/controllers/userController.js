const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

/**
 * 
 * @param {emial,username,passsword} req 
 * @param {token,user} res 
 * @returns token and user details
 */
// Register a new user
exports.registerUser = async (req, res) => {
    console.log("request was recived on this signup routes");
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        // Save the user to the database
        await user.save();

        // Generate a JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({ message: 'User registered successfully', token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @param {email, password} req
 * @param {token, user} res
 * @returns token and user details
 */
exports.loginUser = async (req, res) => {
    console.log("request was recived")
    const { email, password } = req.body;

    try {
        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'invalid emails' });
        }

        // Check if password is correct
        const iscorrectPassword = await bcrypt.compare(password, user.password);
        if (!iscorrectPassword) {
            return res.status(400).json({ message: 'invalid password' });
        }

        // Generate a JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'User logged in successfully', token, user });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};


/**
 * @returns success message 
 */
exports.logoutUser = (req, res) => {
    res.status(200).json({ message: 'User logged out successfully' });
};

/**
 * 
 * @param {userId from middleware} req 
 * @param {user} res 
 * @returns user details
 */
exports.getMe = async (req, res) => {
    try {
        const userId  = req.userId; 
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User details retrieved successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

