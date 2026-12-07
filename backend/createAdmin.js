
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./src/models/user");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await User.findOne({
            role: "ADMIN"
        });

        if (existingAdmin) {
            console.log("Admin account already exists!");
            return;
        }

        const admin = new User({
            name: "System Admin",
            email: "admin@gmail.com",
            password: "Admin@123456",
            role: "ADMIN"
        });

        await admin.save();

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error("Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
