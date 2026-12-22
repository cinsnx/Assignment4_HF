const express = require("express");
const productController = require("../controllers/ProductController");
const router = express.Router();

// get product
router.get("/", productController.getAllProducts);

// get product by id
router.get("/:id", productController.getProductById);

// create product
router.post("/", productController.createProduct);

// update product by id
router.put("/:id", productController.updateProductById);

// delete product by id
router.delete("/:id", productController.deleteProductById);

// delete all
router.delete("/", productController.deleteAllProducts);

module.exports = router;