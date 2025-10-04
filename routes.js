const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// CRUD routes
router.post("/", productController.createProduct);       // Create
router.get("/", productController.getAllProducts);       // Read all
router.get("/:id", productController.getProductById);    // Read by ID
router.put("/:id", productController.updateProduct);     // Update by ID
router.delete("/:id", productController.deleteProduct);  // Delete by ID

module.exports = router;
