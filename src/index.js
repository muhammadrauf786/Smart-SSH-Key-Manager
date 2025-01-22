require('dotenv').config();
const { startApi } = require('./api');

// Initialize the Smart SSH Key Manager Portal
console.log("🔐 Starting SecOps Smart SSH Key Manager Portal...");
startApi();
