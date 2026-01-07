import User from "../models/user.model.js";
import FoodPartner from "../models/foodpartner.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function registerUser(req, res) {
  const { username, email, password, phone } = req.body;

  const existingUser = await User.findOne({email});
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    email,
    password: hashedPassword,
    phone,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);
  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      phone: user.phone,
    },
  });
}

async function loginUser(req,res){
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({message:"Invalid email or password"});
    }

    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(400).json({message:"Invalid email or password"});
    }
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    );
    res.cookie("token", token);
    res.status(200).json({message: "User logged in successfully"},{
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
        }
    });
}

function logoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({message:"User logged out successfully"});
}

async function registerFoodPartner(req, res) {
    const { username, email, password, phone, location } = req.body;

    const existingUser = await FoodPartner.findOne({email});
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });  
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const foodPartner = await FoodPartner.create({
      username,
      email,
      password: hashedPassword,
      phone,
      location,
    });
    const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(201).json({
      message: "Food Partner registered successfully",
      foodPartner: {
        id: foodPartner._id,
        username: foodPartner.username,
        email: foodPartner.email,
        phone: foodPartner.phone,
        location: foodPartner.location,
      },
    });
}

async function loginFoodPartner(req,res){
    const {email,password} = req.body;
    const foodPartner = await FoodPartner.findOne({email});
    if(!foodPartner){
        return res.status(400).json({message:"Invalid email or password"});
    }   
    const isPasswordValid = await bcrypt.compare(password,foodPartner.password);

    if(!isPasswordValid){
        return res.status(400).json({message:"Invalid email or password"});
    }
    const token = jwt.sign(
      { id: foodPartner._id },
      process.env.JWT_SECRET
    );
    res.cookie("token", token);
    res.status(200).json({message: "Food Partner logged in successfully"},{
        foodPartner:{
            id:foodPartner._id,
            username:foodPartner.username,
            email:foodPartner.email,
        }
    });
}

function logoutFoodPartner(req, res){
    res.clearCookie("token");
    res.status(200).json({message:"Food Partner logged out successfully"});
}

export default { registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner };