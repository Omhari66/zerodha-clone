const User = require("../Models/UserModel");
const { createSecretToken } = require("../util/SecretToken");
const bcrypt = require("bcryptjs");

module.exports.Signup = async (req, res, next) => {
  try {
    const { email, password, username, createdAt } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);
    const user = await User.create({ email, password: hashedPassword, username, createdAt });
    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,   // frontend JS se access nahi kar paayega
      secure: false,    // production me true + https
      sameSite: "none",
    });
    res
      .status(201)
      .json({ message: "User signed in successfully", success: true, token,user:{
        id:user._id,
        email:user.email,
        username:user.username,
      } });
  
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports.Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if(!email || !password ){
      return res.json({message:'All fields are required'})
    }
    const user = await User.findOne({ email });
    if(!user){
      return res.json({message:'Incorrect password or email' }) 
    }
    const auth = await bcrypt.compare(password,user.password)
    if (!auth) {
      return res.json({message:'Incorrect password or email' }) 
    }
     const token = createSecretToken(user._id);
     res.cookie("token", token, {
       httpOnly: true,
      secure: false,  // https ke liye true
      sameSite: "lax",
       maxAge: 3*24*60*60*1000, 
     });
     res.status(201).json({ message: "User logged in successfully", success: true ,user:{
      id:user._id,
      email:user.email,
      username:user.username,
     }});
    
  } catch (error) {
    console.error(error);
     res.status(500).json({ success: false, message: "Server error" });
  }
}