const User = require('./../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// register
exports.register = async(req,res)=>{

 try{

   const {email,password} = req.body;

   const existing =
     await User.findOne({email});

   if(existing){
      return res
      .status(400)
      .json({message:"User exists"});
   }

   const hashed =
      await bcrypt.hash(password,10);

   const user =
      await User.create({
          email,
          password:hashed
      });

   res.status(201).json(user);

 }catch(err){

   res.status(500).json(err);

 }
};

// login

exports.login = async(req,res)=>{

 const {email,password}=req.body;

 const user =
 await User.findOne({email});

 if(!user){
   return res.status(401);
 }

 const match =
 await bcrypt.compare(
     password,
     user.password
 );

 if(!match){
   return res.status(401);
 }

 const token =
 jwt.sign(
 {
     userId: user._id,
   role: user.role
 },
 process.env.JWT_SECRET,
 {
   expiresIn:"1d"
 });

 res.json({token});
};

// profile
exports.profile = async (req, res) => { 
  try {
    const user = await User.findById(req.user.userId).select('-password')
    return res.json({user,"testing":"my "})
  } catch (err) { 
   return  res.status(500).json(err)
  }
}


