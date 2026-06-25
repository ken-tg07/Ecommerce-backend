const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect("mongodb://localhost:27017/DB")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log("Error connecting to MongoDB"+err)
});
const userSchema = new mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    image:String
});
const User = mongoose.model("User",userSchema);
const productSchema = new mongoose.Schema({
    prductId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
    });
const Order = mongoose.model("Order",productSchema);
app.post("/order",async(req,res)=>{
    const {prductId} = req.body;
    if(!prductId){
        return res.status(400).send("Product ID is required");
    }
    const newOrder = new Order({prductId});
    await newOrder.save();
    res.send(newOrder);
});
app.get("/",(req,res)=>{
    res.send("Hello");
});
app.post("/user",(req,res)=>{
    res.send(req.body);
});
app.get("/getproduct",async(req,res)=>{
    const users = await User.find();
    res.send(users);
});
app.post("/users",async(req,res)=>{
    const{name,price,description,image} = req.body;
    if(!name || !price || !description || !image){
        return res.status(400).send("All fields are required");
    }
    const user = new User({name,price,description,image});
    await user.save();
    res.send(user);
});
app.get("/getproducts/:id",async(req,res)=>{
    const {id} = req.params;
    const user = await User.findById(id);
    if(!user){
        return res.status(404).send("User not found");
    }
    res.send(user);
});
app.post("/manyproducts",async(req,res)=>{
    const products = req.body;
    const users = await User.insertMany(products);
    res.send(users);
});
app.delete("/delete/:id",async(req,res)=>{
    const {id} = req.params;
    const user = await User.findByIdAndDelete(id);
    if(!user){
        return res.status(404).send("User not found");
    }
    res.send(user);
});
app.listen(3000,()=>{
    console.log("Server is listening");
});