import FoodPartner from "../models/foodpartner.model.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

async function authenticateFoodPartner(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const foodPartner = await FoodPartner.findById(decoded.id);
        if(!foodPartner){
            return res.status(401).json({message:"Please Login First"});
        }

        req.foodPartner = foodPartner;
        next();
        
    }
    catch(err){
        return res.status(401).json({message:"Invalid token"});
    }
}

async function authenticateUser(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if(!user){
            return res.status(401).json({message:"Please Login First"});
        }
        req.user = user;
        next();
    }
    catch(err){
        return res.status(401).json({message:"Invalid token"});
    }
}

export default {authenticateFoodPartner, authenticateUser};