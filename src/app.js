const express = require('express');
const authRoutes = require("./routes/auth.route");
const cookieParser = require("cookie-parser");
const Postroutes = require("./routes/post.routes");
const cors = require('cors');

const app = express();


app.use((req, res, next) => {
	console.log(new Date().toISOString(), req.method, req.originalUrl);
	next();
});


app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());


app.use("/auth", authRoutes);
app.use("/api", Postroutes);

module.exports = app;
 