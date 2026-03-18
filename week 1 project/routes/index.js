var express = require('express');
var router = express.Router();
const validator = require('validator');
const bcrypt =require('bcrypt');
const jwt = require('jsonwebtoken');
/* GET home page. */
router.get('/login', function(req, res) {
  console.log("Get Login Page");
  res.render ('login');
});
router.post('/login',function(req,res)
{
  console.log("Post Login Hit");
  const email =req.body.email;
  const password = req.body.password;
  // check empty
  if (!email || !password)
  {
    return res.send("Email or Password missing");
  }
  //validation email
  if (!validator.isEmail(email))
    {return res.send("Invalid Email");}
  //Hashed Password
  const hashedPassword =awaitbcrypt.hash(password,10);
  // Generate token
  const token = jwt.sign({user:email},"mysecretkey",{
    expiresIn: "1h"
  });
  console.log("Email:",email);
  console.log("Hashed password:",hashedPassword);
  console.log("Token:",token);
  res.send("Login Successful");
});
module.exports = router;