require("dotenv").config()
const app = require("./src/app")
const connectdb = require("./src/db/db.js")
const authRoutes = require("./src/routes/auth.route")   

connectdb()

app.use("/api/auth", authRoutes)  

app.listen(3000, () => {
    console.log("On Port 3000")
})
