
import express from "express";
import User from "../models/User.js";
import Property from "../models/Property.js";
import protect from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";
import mongoose from "mongoose";

const router = express.Router();
const isValidId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};

// Protection de toutes les routes administrateur
router.use(protect, admin);

// Statistiques du tableau de bord
router.get("/stats", async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalProperties = await Property.countDocuments();

        res.status(200).json({
            totalUsers,
            totalProperties
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors du chargement des statistiques."
        });
    }
});

// Liste de tous les utilisateurs
router.get("/users", async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des utilisateurs."
        });
    }
});

// Liste de toutes les annonces
router.get("/properties", async (req, res) => {
    try {
        const properties = await Property.find()
            .populate("owner", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(properties);
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des annonces."
        });
    }
});
// Supprimer un utilisateur
router.delete("/users/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
    return res.status(400).json({
        message: "Identifiant utilisateur invalide."
    });
}
        // Empêcher l'administrateur de supprimer son propre compte
        if (req.params.id === req.user.id) {
            return res.status(400).json({
                message: "Vous ne pouvez pas supprimer votre propre compte."
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable."
            });
        }

        // Supprimer également les annonces de cet utilisateur
        await Property.deleteMany({ owner: user._id });

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Utilisateur et ses annonces supprimés avec succès."
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression de l'utilisateur."
        });
    }
});


// Supprimer une annonce
router.delete("/properties/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
    return res.status(400).json({
        message: "Identifiant annonce invalide."
    });
}
        const property = await Property.findByIdAndDelete(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Annonce introuvable."
            });
        }

        res.status(200).json({
            message: "Annonce supprimée avec succès."
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression de l'annonce."
        });
    }
});
// Modifier le rôle d'un utilisateur
router.put("/users/:id/role", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
    return res.status(400).json({
        message: "Identifiant utilisateur invalide."
    });
}
        const { role } = req.body;

        if (!["user", "admin"].includes(role)) {
            return res.status(400).json({
                message: "Rôle invalide."
            });
        }

        // Empêcher l'administrateur de modifier son propre rôle
        if (req.params.id === req.user.id) {
            return res.status(400).json({
                message: "Vous ne pouvez pas modifier votre propre rôle."
            });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable."
            });
        }

        res.status(200).json({
            message: "Rôle modifié avec succès.",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la modification du rôle."
        });
    }
});
export default router;
