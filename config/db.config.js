const mongoose = require("mongoose");
const seedIfEmpty = require("./seed");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/Marketplace");
        console.log("MongoDB connected");
        try {
            await seedIfEmpty();
        } catch (err) {
            console.error("Seeding skipped:", err.message);
        }
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;