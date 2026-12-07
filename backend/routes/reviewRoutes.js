import express from "express";
import Review from "../models/Review.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Ajouter un avis
router.post("/", protect, async (req, res) => {
    try {
        const { property, rating, comment } = req.body;

        if (!property || !rating || !comment) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires."
            });
        }

        const review = await Review.create({
            user: req.user._id,
            property,
            rating,
            comment
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Afficher les avis d'un bien
router.get("/property/:propertyId", async (req, res) => {
    try {
        const reviews = await Review.find({
            property: req.params.propertyId
        })
            .populate("user", "name")
            .sort({ createdAt: -1 });

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Modifier son avis
router.put("/:id", protect, async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Avis introuvable."
            });
        }

        if (review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Vous ne pouvez modifier que vos propres avis."
            });
        }

        review.rating = req.body.rating ?? review.rating;
        review.comment = req.body.comment ?? review.comment;

        await review.save();

        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Supprimer son avis
router.delete("/:id", protect, async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Avis introuvable."
            });
        }

        if (review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Vous ne pouvez supprimer que vos propres avis."
            });
        }

        await review.deleteOne();

        res.status(200).json({
            message: "Avis supprimé avec succès."
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;