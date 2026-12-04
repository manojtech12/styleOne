const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const initDB = require("./db");
const authMiddleware = require("./authMiddleware");


require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

let db;

// Groq AI route
app.use("/api/ai", require("./ai.JS"));

app.get("/", (req, res) => {
    res.send("StyleOne AI Server Running");
});

// Signup route
app.post("/api/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existing = await db.get(
            "SELECT id FROM users WHERE email = ? OR username = ?",
            [email, username]
        );

        if (existing) {
            return res.status(409).json({
                message: "Email or username already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.run(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            [username, email, hashedPassword]
        );

        res.status(201).json({
            message: "Signup successful"
        });

    } catch (error) {
        console.error(error);

        if (error.code === "SQLITE_CONSTRAINT") {
            return res.status(409).json({
                message: "Email or username already exists"
            });
        }

        res.status(500).json({
            message: "Signup failed"
        });
    }
});

// Login route
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await db.get(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Protected profile route
app.get("/api/profile", authMiddleware, async (req, res) => {
    try {
        const user = await db.get(
            "SELECT id, username, email FROM users WHERE id = ?",
            [req.user.id]
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch profile"
        });
    }
});

// Product search route
app.get("/api/products", async (req, res) => {
    try {
        const search = String(req.query.search || "");

        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();

        const filteredProducts = products.filter((product) =>
            product.title
                .toLowerCase()
                .includes(search.toLowerCase())
        );

        res.json(filteredProducts);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
});

const PORT = 5000;

// Initialize database
async function startServer() {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        db = await initDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Database connected successfully");
        });

    } catch (error) {
        console.error("Server initialization failed", error);
    }
}

startServer();