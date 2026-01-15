const User= require('../models/user.model');
const {hashedPassword, comparePassword}= require('../utils/hash');
const {generateAccessToken, generateRefreshToken}= require('../utils/jwt');
const {verifyRefreshToken} = require('../utils/jwt');



const register = async (req, res) => {
    const {email, password}= req.body;
    try {
        const exists = await User.findOne({email});
        if(exists){
            return res.status(400).json({message: 'User already exists'});
        }

        const hashed = await hashedPassword(password);
        await User.create({email, password: hashed});
        res.status(201).json({message: 'User registered successfully'});
    } catch (error) {
        res.status(500).json({message: 'Server error'});

    }
};



        const login = async (req, res) => {
    const {email, password}= req.body;
    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: 'Invalid credentials'});
        }
        const isMatch = await user.comparePassword(password,user.password);
        if(!isMatch){
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const accesToken = generateToken({id: user._id, email: user.email});
        const refreshToken = generateRefreshToken({id: user._id.toString()});

            user.refreshToken = refreshToken;
            await user.save();

            res.json({accessToken, refreshToken});
    } catch (error) {
        res.status(500).json({message: 'Server error'});
    }
};


const refreshToken = async (req, res) => {
    const {refreshToken} = req.body;
    if(!refreshToken){
        return res.status(400).json({message: 'Refresh token is required'});
    }

    try {
        const payload = verifyRefreshToken(refreshToken);
        const user = await User.findById(payload.userid);

    if(!user || user.refreshToken !== refreshToken)
        return res.status(401).json({message: 'Invalid refresh token'});

    const newAccessToken = generateToken(user._id.toString());
    const newRefreshToken = generateRefreshToken({id: user._id.toString()});

    user.refreshToken = newRefreshToken;
    await user.save();
    res.json({accessToken: newAccessToken, refreshToken: newRefreshToken});
    } catch (error) {
        res.status(500).json({message: 'Invalid token or expired token'});
    }
};

module.exports = {register, login, refreshToken}