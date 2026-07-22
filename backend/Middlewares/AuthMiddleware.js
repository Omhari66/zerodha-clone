const User = require("../Models/UserModel");
const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports.userVerification = async (req, res) => {
  const token = req.body.token || req.cookies.token;

  if (!token) return res.json({ valid: false });

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await User.findById(decoded.id).select("-password"); // password exclude

    if (!user) return res.json({ valid: false });

    // ✅ return full user object
    res.json({ valid: true, user });
  } catch (err) {
    console.error(err);
    res.json({ valid: false });
  }
};
