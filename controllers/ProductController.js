const mongoose = require("mongoose");
const ProductModel = require("../model/ProductModel");

const ALLOWED_FIELDS = ["name", "description", "price", "quantity", "category", "image"];

function pickProductFields(body) {
    const source = body && typeof body === "object" ? body : {};
    const data = {};
    ALLOWED_FIELDS.forEach((key) => {
        if (source[key] !== undefined) data[key] = source[key];
    });
    return data;
}

function escapeRegex(text) {
    return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildNameFilter(name) {
    const keyword = Array.isArray(name) ? name[0] : name;
    if (typeof keyword !== "string" || keyword.trim() === "") 
        return {};
    return { 
        name: { $regex: escapeRegex(keyword.trim()), $options: "i" } 
    };
}

function validateProductPayload(data) {
    if (data.name !== undefined && String(data.name).trim() === "") {
        return "name cannot be empty";
    }
    if (data.price !== undefined) {
        const price = Number(data.price);
        if (Number.isNaN(price) || price < 0) return "price must be a number >= 0";
    }
    if (data.quantity !== undefined) {
        const quantity = Number(data.quantity);
        if (Number.isNaN(quantity) || quantity < 0) return "quantity must be a number >= 0";
    }
    if (data.category !== undefined && typeof data.category !== "string") {
        return "category must be a string";
    }
    return null;
}
  
function isValidId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

function sendError(res, err) {
    if (err && (err.name === "ValidationError" || err.name === "CastError")) {
        return res.status(400).json({ ok: 0, message: err.message });
    }
    return res.status(500).json({ ok: 0, message: (err && err.message) || "Internal Server Error" });
}

const ProductController = {
    getAllProducts: async (req, res) => {
        try {
            const products = await ProductModel.find(buildNameFilter(req.query.name)).sort({ _id: 1 });
            return res.status(200).json({ ok: 1, data: products });
        } catch (err) {
            return sendError(res, err);
        }
    },
    getProductById: async (req, res) => {
        try {
            const { id } = req.params;
            if (!isValidId(id)) {
                return res.status(400).json({ ok: 0, message: "Invalid product id" });
            }
      
            const product = await ProductModel.findById(id);
            if (!product) {
                return res.status(404).json({ ok: 0, message: "Product not found" });
            }
            return res.status(200).json({ ok: 1, data: product });
        } catch (err) {
            return sendError(res, err);
        }
    },
    createProduct: async (req, res) => {
        try {
            const data = pickProductFields(req.body);
        
            if (!data.name || String(data.name).trim() === "") {
                return res.status(400).json({ ok: 0, message: "name is required" });
            }
            const invalid = validateProductPayload(data);
            if (invalid) {
                return res.status(400).json({ ok: 0, message: invalid });
            }
        
            const product = await ProductModel.create(data);
            return res.status(201).json({ ok: 1, data: product });
        } catch (err) {
            return sendError(res, err);
        }
    },
    updateProductById: async (req, res) => {
        try {
            const { id } = req.params;
            if (!isValidId(id)) {
                return res.status(400).json({ ok: 0, message: "Invalid product id" });
            }
      
            const data = pickProductFields(req.body);
            if (Object.keys(data).length === 0) {
                return res.status(400).json({ ok: 0, message: "No fields to update" });
            }
            const invalid = validateProductPayload(data);
            if (invalid) {
                return res.status(400).json({ ok: 0, message: invalid });
            }
      
            const product = await ProductModel.findByIdAndUpdate(
                id,
                { $set: data },
                { new: true, runValidators: true }
            );
      
            if (!product) {
                return res.status(404).json({ ok: 0, message: "Product not found" });
            }
            return res.status(200).json({ ok: 1, data: product });
        } catch (err) {
            return sendError(res, err);
        }
    },
    deleteProductById: async (req, res) => {
        try {
            const { id } = req.params;
            if (!isValidId(id)) {
                return res.status(400).json({ ok: 0, message: "Invalid product id" });
            }
      
            const product = await ProductModel.findByIdAndDelete(id);
            if (!product) {
                return res.status(404).json({ ok: 0, message: "Product not found" });
            }
            return res.status(200).json({ ok: 1, deletedCount: 1, data: product });
        } catch (err) {
            return sendError(res, err);
        }
    },
    deleteAllProducts: async (req, res) => {
        try {
            const result = await ProductModel.deleteMany({});
            const deletedCount =
                typeof result.deletedCount === "number" ? result.deletedCount : result.n || 0;
      
            return res.status(200).json({ ok: 1, deletedCount });
        } catch (err) {
            return sendError(res, err);
        }
    }
};

module.exports = ProductController;