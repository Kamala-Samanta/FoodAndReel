import storageService from '../services/storage.service.js';
import Food from '../models/food.model.js';
import { v4 as uuid } from 'uuid';

async function createFood(req,res){
    console.log(req.foodPartner);
    console.log(req.body);
    console.log(req.file); 
    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

    const foodItem = await Food.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id,
    })

    // console.log(fileUploadResult);
    res.status(201).json({message:"Food Item Created Successfully", foodItem});
}

async function getFoodItems(req, res) {
    const foodItems = await Food.find({});
    res.status(200).json({
        message: "Food Items fetched successfully",
        foodItems
    })
}

export default {createFood, getFoodItems};