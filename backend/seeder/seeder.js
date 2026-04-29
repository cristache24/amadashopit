import mongoose from "mongoose";
import products from "./data.js";
import Product from "../modals/product.js";

const seedProducts = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://cristache24:cristache99@cluster0.r0b4z.mongodb.net/shopit-v2?retryWrites=true&w=majority&appName=Cluster0&authSource=admin"
    );

    await Product.deleteMany();
    console.log("Products are deleted");

    await Product.insertMany(products);
    console.log("Products are added");
    process.exit();
  } catch (error) {
    console.log(error.message);
    process.exit();
  }
};

seedProducts();
