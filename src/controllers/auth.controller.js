 const userModel = require("../model/user.model") 
 const jwt = require("jsonwebtoken")
 const bcrypt = require("bcryptjs")
    
async function registercontroller (req ,res ){
    
      const {username , password} = req.body

     const user = await userModel.findOne({
        username
     }) 
     
     if(user){
        return res.status(409).json({
            message:"UserName  Already Exist",
        })
     }

     const isuser = await userModel.create({
        username ,
         password : await bcrypt.hash(password , 10)
     })

     const token = jwt.sign({id:isuser._id},process.env.JWT)

     res.cookie ("token",token)

     res.status(201).json({
      message:"User Created Successfully",
      user: isuser  
   })
}
 
 async function logincontroller (req , res){
   const {username , password} = req.body
   
   const user = await userModel.findOne({
      username ,
   })

   if(!user){
      return res.status(400).json({
         message:"User Not Found"
      })
   }

   const pass = await  bcrypt.compare(password ,user.password)
     if(!pass){
      return res.status(400).json({
         message:"Invalid Password"
      })
   }

   const token = jwt.sign({id:user._id},process.env.JWT)
   res.cookie("token" , token)

   res.status(200).json({
      message:"Login Successfull",
      user:{

         username: user.username,
         id: user._id
      }
   })

 }


module.exports = {
    registercontroller, logincontroller
}