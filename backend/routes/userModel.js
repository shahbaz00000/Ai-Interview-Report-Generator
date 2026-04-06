const express = require('express');
const userRouter = express.Router();
const bcrypt = require('bcrypt');
const userController = require('../controllers/userController');

/**
 * @route POST /api/users/register
 * @desc Register a new user
 * @access Public   
 */
userRouter.post('/register',userController.registerUser);

/**
 * @route POST /api/users/login
 * @desc Login a user
 * @access Public
 */
userRouter.post('/login', userController.loginUser);

/**
 * @route POST /api/users/logout
 * @desc Logout a user
 * @access Public
 */
userRouter.post("/logout",userController.logoutUser);

/**
 * @route GET /api/users/get-me
 * @desc Get the details of the logged-in user
 * @access Private
 */
userRouter.get("/get-me",userController.getMe);

module.exports = userRouter;