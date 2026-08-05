import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
// import User from "../model/user.model.js";
export const signup = async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    if (!fullName || !email || !password) {
      return res.status(400).json("All Fields Are Required");
    }
    if (password < 6) {
      return res.status(400).json("Password Must Be Six Character");
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json("User Already Exist");
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });
    if (newUser) {
      // jwt token generation
      generateToken(newUser._id, res);
      await newUser.save();
      res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        password: newUser.password,
      });
    } else {
      res.status(400).json("User Not Created");
    }
  } catch (error) {
    console.log("Error in signup controller:", error.message);
    res.status(500).json("Internal Server Error");
  }
};
export const login = (req, res) => {
  res.send("signup route");
};
export const logout = (req, res) => {
  res.send("signup route");
};
