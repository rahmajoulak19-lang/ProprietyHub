
import express from "express";

import {
    register,
    login,
    getProfile,
    updateProfile,
    updatePassword
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Inscription
router.post("/register", register);

// Connexion
router.post("/login", login);

// Consulter le profil
router.get("/profile", protect, getProfile);

// Modifier le profil
router.put("/profile", protect, updateProfile);

// Modifier le mot de passe
router.put("/change-password", protect, updatePassword);

export default router;
