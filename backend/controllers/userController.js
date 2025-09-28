const Users = require('../modules/userSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const userSignUp = async (req,res) => {
   const {username, email, password} = req.body
   if(!username || !email || !password){
        return res.status(400).json({error:"All Fields are required"})
   }
   try{
        let user = await Users.findOne({email});
        if (user) {
            return res.status(409).json({ error: "Email already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await Users.create({
            username, email, password:hashedPassword

        })
        let token =  jwt.sign({email, id:newUser._id}, process.env.SECRET_JWT_KEY, {expiresIn:'7d'})
        return res.status(200).json({user:newUser,token})

   }catch(err){
      return  res.status(404).json({error:"Error"})
   }
}

const userLogIn =  async (req,res) => {
     const {email, password} = req.body
    if(!email || !password){
          return  res.status(400).json({error:"All Fields are required"})
    }
    try{
        let user = await Users.findOne({email});
        if(user && await bcrypt.compare(password, user.password)){
            let token =  jwt.sign({email, id:user._id}, process.env.SECRET_JWT_KEY, {expiresIn:'7d'})
            return res.status(200).json({user,token})
        }else{
            return res.status(400).json({error:"Invalid Credentials"})
        }
    }catch(err){
       return res.status(404).json({error:"Error"})
    }
}

const getUser  = async (req,res) => {
     try{
        let user = await Users.findById(req.params.id)
        if(user){
            return res.json({username:user.username, email:user.email})
        }else{
            return res.json({error:"No user found"})
        }
     }catch(err){
        return res.status(404).json({error:"Error"})
     }
}

module.exports = {userSignUp, userLogIn, getUser}