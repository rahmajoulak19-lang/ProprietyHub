
import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
    sendMessage,
    getReceivedMessages,
    getSentMessages,
    markMessageAsRead
} from "../controllers/messageController.js";

const router = express.Router();

// Toutes les routes nécessitent une connexion
router.use(protect);

// Envoyer un message
router.post("/", sendMessage);

// Consulter les messages reçus
router.get("/received", getReceivedMessages);

// Consulter les messages envoyés
router.get("/sent", getSentMessages);

// Marquer un message comme lu
router.put("/:id/read", markMessageAsRead);

export default router;
