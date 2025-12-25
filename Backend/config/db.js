import mongoose from "mongoose";

export const connectDB = async ()=>{
    await mongoose.connect('mongodb+srv://kavya:kavya28@cluster0.v9zkkbl.mongodb.net/food-del').then(()=>console.log("DB connected"))
}