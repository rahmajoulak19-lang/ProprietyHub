
import express from "express";

import {
    addFavorite,
    removeFavorite,
    getFavorites
} from "../controllers/favoriteController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Consulter mes favoris
router.get("/", protect, getFavorites);

// Ajouter une annonce aux favoris
router.post("/:id", protect, addFavorite);

// Retirer une annonce des favoris
router.delete("/:id", protect, removeFavorite);

export default router;
