const express = require("express");
const jwt = require("jsonwebtoken");
const userModel = require("../model/user.model");
const router = express.Router();
const authmiddleware = require("../middlewares/auth.middleware");
const {createPostcontroller} = require("../controllers/post.controller");   
const multer = require("multer");
const postModel = require("../model/post.model");


const upload = multer({storage : multer.memoryStorage()})

router.post("/posts",  authmiddleware , upload.single("image"),
    createPostcontroller
);


router.get("/posts", async (req, res) => {
    try {
        const posts = await postModel.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch posts" });
    }
});

module.exports = router;




