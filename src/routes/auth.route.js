const express = require("express");
const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const {registercontroller , logincontroller} = require("../controllers/auth.controller")

const router = express.Router();


router.post("/register", registercontroller);
 router.post("/login", logincontroller);
 
 

module.exports = router;
