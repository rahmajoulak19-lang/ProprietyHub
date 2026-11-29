import express from "express";
import {
    createProperty,
    getProperties,
    getPropertyById,
    getMyProperties,
    deleteProperty,
    updateProperty
} from "../controllers/propertyController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProperties);
router.get("/my-properties", protect, getMyProperties);
router.get("/:id", getPropertyById);
router.post("/", protect, createProperty);
router.delete("/:id", protect, deleteProperty);
router.put("/:id", protect, updateProperty);

export default router;