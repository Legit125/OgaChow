const mongoose = require('mongoose');
const userModel = require('../Model/UserModel');
const bcrypt = require("bcrypt");


//create a new user
const createUser = async (req, res) => {
    try {
        const { username, email, password, phone, gender, address } = req.body;
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const phoneExists = await userModel.findOne({ phone });
        if (phoneExists) {
            return res.status(400).json({ message: 'Phone number already exists' });
        }
        
        //hash the password before saving it to the database
        // const bcrypt = require('bcrypt');
        // const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, 5);

        //create user
        const newUser = new userModel({ username, email, password, phone, gender, address });
        const savedUser = await newUser.save();
        return res.status(201).json(savedUser);

    } catch (error) {
        return res.status(500).json({ message: 'Error creating user: ' + error.message });
    }
};

//login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found, invalid credentials' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        //jwt
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(200).json({ message: 'login sucessful', user });
    } catch (error) {
        return res.status(500).json({ message: 'Error logging in user: ' + error.message });
    }
};
module.exports = {
    createUser,
    loginUser,
};