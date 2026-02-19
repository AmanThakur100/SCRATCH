import mongoose from "mongoose";
import { User } from "./models/user.model.js";
import { Product } from "./models/product.model.js";
import config from "config";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

dotenv.config();

async function run() {
    try {
        await mongoose.connect(config.get("MONGODB_URI") + "/scatch");
        console.log("Connected to DB");

        const testEmail = "test@example.com";
        const testPassword = "password";
        const hash = await bcrypt.hash(testPassword, 10);

        // Create user
        await User.deleteOne({ email: testEmail });
        const user = await User.create({
            fullname: "Test User",
            email: testEmail,
            password: hash,
        });
        console.log("Created test user:", testEmail, testPassword);

        // Clear and create products
        await Product.deleteMany({});

        // We cannot easily create a true image buffer from here in a pure script without a file, 
        // so we will just create a tiny 1x1 transparent png buffer.
        const tinyPngBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

        const p1 = await Product.create({
            name: "Classic Denim",
            price: 1500,
            discount: 200,
            bgcolor: "#e0f2fe", // light blue
            panelcolor: "#bae6fd", // slightly darker blue
            textcolor: "#0369a1", // dark blue
            image: Buffer.from(tinyPngBase64, "base64"),
        });

        const p2 = await Product.create({
            name: "Vintage T-Shirt",
            price: 800,
            discount: 0,
            bgcolor: "#ffedd5", // light orange
            panelcolor: "#fed7aa",
            textcolor: "#c2410c",
            image: Buffer.from(tinyPngBase64, "base64"),
        });
        console.log("Created products");

        // Add to cart
        user.cart.push(p1._id, p2._id);
        await user.save();
        console.log("Added products to cart!");

    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from DB");
    }
}

run();
