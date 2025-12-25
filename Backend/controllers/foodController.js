import foodModel from "../models/foodModel.js";
import fs from 'fs'

//using these to create the admin panel
//add food item

const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })
    try {
        await food.save();
        res.json({ success: true, message: "Food Added" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "error" })
    }
}

// display all food list

const listFood = async(req,res)=>{
    try {
        const foods = await foodModel.find({})
        res.json({success:true,data:foods})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
    }
      
}

//remove food item

const removeFood = async(req,res)=>{
    try {
        //getting the food item through the id
        const food = await foodModel.findById(req.body.id)
        console.log(food)
        //to remove the food image from the upload folder
        fs.unlink(`uploads/${food.image}`,()=>{})
        //remove the item from the database
        await foodModel.findByIdAndDelete(req.body.id)
        res.json({success:true,message:"food removed"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"error"})
    }

}
export { addFood,listFood ,removeFood}