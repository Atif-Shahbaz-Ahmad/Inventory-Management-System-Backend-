const mongoose = require('mongoose');
const url = 'mongodb://localhost:27017/UCP';
mongoose.connect(url);
const connection = mongoose.connection;

connection.on('connected',()=>{
    console.log('MongoDB connected');
});
connection.on('disconnected',()=>{
    console.log('MongoDB disconnected');
});
connection.on('error',()=>{
    console.log('MongoDB error');
});

module.exports = connection;