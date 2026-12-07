
import express from "express";
import FAQ from "../models/FAQ.js";
import protect from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";

const router = express.Router();

// Consulter toutes les questions (public)
router.get("/", async (req, res) => {
    try {
        const faqs = await FAQ.find().sort({ createdAt: -1 });
        res.status(200).json(faqs);
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors du chargement des FAQ."
        });
    }
});

// Ajouter une question (admin seulement)
router.post("/", protect, admin, async (req, res) => {
    try {
        const { question, answer } = req.body;

        if (!question || !answer) {
            return res.status(400).json({
                message: "La question et la réponse sont obligatoires."
            });
        }

        const faq = await FAQ.create({ question, answer });

        res.status(201).json({
            message: "Question ajoutée avec succès.",
            faq
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de l'ajout de la question."
        });
    }
});

// Modifier une question (admin seulement)
router.put("/:id", protect, admin, async (req, res) => {
    try {
        const { question, answer } = req.body;

        const faq = await FAQ.findByIdAndUpdate(
            req.params.id,
            { question, answer },
            { new: true, runValidators: true }
        );

        if (!faq) {
            return res.status(404).json({
                message: "Question introuvable."
            });
        }

        res.status(200).json({
            message: "Question modifiée avec succès.",
            faq
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la modification."
        });
    }
});

// Supprimer une question (admin seulement)
router.delete("/:id", protect, admin, async (req, res) => {
    try {
        const faq = await FAQ.findByIdAndDelete(req.params.id);

        if (!faq) {
            return res.status(404).json({
                message: "Question introuvable."
            });
        }

        res.status(200).json({
            message: "Question supprimée avec succès."
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression."
        });
    }
});

export default router;
