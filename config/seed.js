/*
 This seed.js is written for initializing database Marketplace including
 Table Categories & Product, inserting the default values for webpage performance
*/

const ProductModel = require("../model/ProductModel");
const CategoryModel = require("../model/CategoryModel");

// default test products
const SAMPLE_PRODUCTS = [
  { name: "Beautiful T-shirt", description: "Summer-style", price: 29.9,
    quantity: 50, category: "Men", image: "/images/t-shirt.png" },
  { name: "Big Hat", description: "Super big", price: 9.9,
    quantity: 20, category: "Teens", image: "/images/hat.png" },
  { name: "Mysterious Pants", description: "Is it really a pair of pants?", price: 49.9,
    quantity: 45, category: "Women", image: "/images/pants.png" }
];

// default categories. 
const SAMPLE_CATEGORIES = [{ name: "Men" }, { name: "Women" }, { name: "Teens" }];
/*
 Actually, the document requires a type named "teens",
 so it was initially created as ‘teens’ in the previous version;
 however, for consistency with the other categories ('Men' & 'Women'),
 I capitalized it to 'Teens'. 
*/

async function seedIfEmpty() {
  if (await ProductModel.estimatedDocumentCount() === 0) {
    await ProductModel.insertMany(SAMPLE_PRODUCTS);
    console.log(`Seeded ${SAMPLE_PRODUCTS.length} products`);
  }
  if (await CategoryModel.estimatedDocumentCount() === 0) {
    await CategoryModel.insertMany(SAMPLE_CATEGORIES);
    console.log(`Seeded ${SAMPLE_CATEGORIES.length} categories`);
  }
}

module.exports = seedIfEmpty;