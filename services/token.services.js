const jwt = require('jsonwebtoken');
const {JWT_SECRET, REFRESH_TOKEN_SECRET} = require('../config/env');

const verifyRefreshToken = (token) => {
    return jwt.verify(token, REFRESH_TOKEN_SECRET);
};

module.exports = {verifyRefreshToken};