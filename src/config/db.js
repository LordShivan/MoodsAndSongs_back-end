const mongoose = require('mongoose');

const connectdb = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB atlas connected!");
    } catch (error) {
        console.log("DB connection error:",error);
        process.exit(1);
    }
}

module.exports = connectdb;