  const jwt =  require("jsonwebtoken");
    const userModel = require("../model/user.model");

  async function authmiddleware (req, res , next) {     
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Token Not Found"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT);

        const user = await userModel.findOne({
            _id: decoded.id,
        
        });

        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }

        // res.status(200).json({ message: "Post accessed successfully"});

        req.user = user;

         next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid Token, Please Login Again"
        });
    }
}

module.exports = authmiddleware;