var express = require('express');
var router = express.Router();
const validator = require('validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// GET login page
router.get('/login', function(req, res) {
    console.log("GET /login HIT");
    res.render('login');
});

// POST login form
router.post('/login', async function(req, res) {
    console.log("POST /login HIT");

    const email = req.body.email;
    const password = req.body.password;

    console.log("Email:", email);
    console.log("Password:", password);

    // Validate input
    if (!email || !password) {
        return res.send("Email or Password missing");
    }

    if (!validator.isEmail(email)) {
        return res.send("Invalid Email");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate JWT token
    const token = jwt.sign({ user: email }, "mysecretkey", { expiresIn: "1h" });

    console.log("Hashed Password:", hashedPassword);
    console.log("Token:", token);

    res.send("Login Successful");
});

module.exports = router;
// GET registration page
router.get('/register', function(req, res) {
    res.render('register');
});

// POST registration form
router.post('/register', async function(req, res) {
    const { username, email, password } = req.body;

    // Simple validation
    if (!username || !email || !password) {
        return res.send("All fields are required");
    }

    if (!validator.isEmail(email)) {
        return res.send("Invalid Email");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user data (for now just console log)
    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Hashed Password:", hashedPassword);

    res.send("Registration Successful");
});