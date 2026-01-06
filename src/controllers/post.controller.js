
const postModel = require("../model/post.model");
const { generateCaption } = require("../service/ai.service");
const { uploadfile } = require("../service/storage.service");
const { v4: uuidv4 } = require("uuid");

async function createPostcontroller(req, res) {
    try {
        const file = req.file;

      
        if (!file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        console.log("File received in controller:", file);

        const base64ImageFile = file.buffer.toString("base64");

        const caption = await generateCaption(base64ImageFile);

        const fileExtension = file.originalname.split('.').pop();
        const filename = `${uuidv4()}.${fileExtension}`;

        const uploadResult = await uploadfile(file.buffer, filename);

        const newPost = await postModel.create({
            caption: caption,
            image : uploadResult.url, 
            createdAt: new Date(),
            folder: "posts",
        });

        res.status(201).json({
            message: "Post created successfully",
            post: newPost
        });

    } catch (error) {
        console.error("Error in createPostcontroller:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
}

module.exports = {
    createPostcontroller
};
