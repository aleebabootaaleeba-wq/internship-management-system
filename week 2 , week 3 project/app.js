var express = require('express');
var path = require('path');
var app = express();

// Parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set views folder and view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade'); // or 'pug' if you prefer

// Routes
var usersRouter = require('./routes/users');
app.use('/', usersRouter);

// Start server
app.listen(3000, function() {
    console.log("Server running on http://localhost:3000");
});