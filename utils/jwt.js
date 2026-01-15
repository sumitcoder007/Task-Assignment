const jwt = require('jsonwebtoken');
const {JWT_SECRET, JWT_REFRESH_SECRET} =require('../config/env');


const generateAccessToken = (userId) => {
    return jwt.sign(userId, process.env.JWT_SECRET, {expiresIn: '15m'});
};

const generateRefreshToken = (userId) => {
    return jwt.sign(userId, process.env.REFRESH_TOKEN_SECRET, {expiresIn: '7d'});
};

module.exports = {generateAccessToken, generateRefreshToken};