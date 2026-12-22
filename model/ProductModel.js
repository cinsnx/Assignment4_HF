const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ProductInfo = {
    name:String,
    description:String,
    price:Number,
    quantity:Number,
    category:String,
    image: { type: String, default: ""}
}

const ProductModel = mongoose.model("Product", new Schema(ProductInfo), "product");
module.exports = ProductModel;