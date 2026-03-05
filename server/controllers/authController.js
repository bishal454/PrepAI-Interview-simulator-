import bcrypt from "bcrypt";
//  to hash and compare passwords

import jwt from "jsonwebtoken";
//to create authentication tokens.

import User from "../models/User.js";


export const register = async (req, res) => {

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    //to prevent duplicate account

    if (existingUser)
        return res.status(400).json({ message: "User already exists" });


    const hashedPassword = await bcrypt.hash(password, 10);
    // hashed he password   where 10 is slaats or  rounds .
    const user = await User.create({
        name,
        email,
        password: hashedPassword,

    });

    res.json({ message: "User registered succcessfully" });

};

export const login = async (req, res) => {

    const { email, password } = req.body;

    //find user by email
    const user = await User.findOne({ email });



    //check if user exists
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    //coapre the password if the user exists

    const isMatch = await bcrypt.compare(password, user.password);
    //conpare the entered password with the hashed password 

    //if password is not match  
    if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });


    // if password  is correct -> generate jwt token


    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
    //created signed authenication token


    //send token to client
    res.json({ token });
};

export const getProfile = async (req, res) => {
    try {
        // req.user comes from your authMiddleware
        const user = await User.findById(req.user.userId).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
