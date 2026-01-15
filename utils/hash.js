const bcrypt = require('bcrypt');

const hashedPassword = async (password) => {
    return bcrypt.hash(password, 10);
};

const comparePassword = async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
};

module.exports = {hashedPassword, comparePassword};