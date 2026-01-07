import mongoose from "mongoose";

const foodPartnerSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
    }
},{timestamps:true});

const FoodPartner = mongoose.model("FoodPartner",foodPartnerSchema);

export default FoodPartner;