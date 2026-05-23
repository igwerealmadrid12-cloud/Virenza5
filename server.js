const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/store");

// Product Schema
const Product = mongoose.model("Product",{
name:String,
price:Number,
image:String
});

// Order Schema
const Order = mongoose.model("Order",{
items:Array,
total:Number,
customer:Object
});

// ADD PRODUCT
app.post("/add-product", async(req,res)=>{
let product = new Product(req.body);
await product.save();
res.json({message:"Product added"});
});

// GET PRODUCTS
app.get("/products", async(req,res)=>{
let products = await Product.find();
res.json(products);
});

// SAVE ORDER + SEND EMAIL
app.post("/order", async(req,res)=>{
let order = new Order(req.body);
await order.save();

// EMAIL
let transporter = nodemailer.createTransport({
service:"gmail",
auth:{
user:"YOUR_EMAIL@gmail.com",
pass:"YOUR_APP_PASSWORD"
}
});

await transporter.sendMail({
from:"store@gmail.com",
to:req.body.customer.email,
subject:"Order Confirmation",
text:"Your order has been received!"
});

res.json({message:"Order placed"});
});

app.listen(5000, ()=>console.log("Server running"));