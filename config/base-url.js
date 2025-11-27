require('dotenv').config();

const config = {
    baseUrl: process.env.BASE_URL || 'https://jsonplaceholder.typicode.com',
    timeout: parseInt(process.env.TIMEOUT) || 10000
};

module.exports = config;