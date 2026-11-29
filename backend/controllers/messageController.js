
import Message from "../models/Message.js";
import Property from "../models/Property.js";

// Envoyer un message au propriétaire
export const sendMessage = async (req, res) => {
    try {
        const { propertyId, subject, content } = req.body;

        if (!propertyId || !subject?.trim() || !content?.trim()) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires."
            });
        }

        const property = await Property.findById(propertyId);

        if (!property) {
            return res.status(404).json({
                message: "Annonce introuvable."
            });
        }

        if (property.owner.toString() === req.user.id.toString()) {
            return res.status(400).json({
                message: "Vous ne pouvez pas vous envoyer un message."
            });
        }

        const message = await Message.create({
            sender: req.user.id,
            receiver: property.owner,
            property: property._id,
            subject: subject.trim(),
            content: content.trim()
        });

        res.status(201).json({
            message: "Message envoyé avec succès.",
            data: message
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de l'envoi du message."
        });
    }
};

// Récupérer les messages reçus
export const getReceivedMessages = async (req, res) => {
    try {
        const messages = await Message.find({
            receiver: req.user.id
        })
            .populate("sender", "name email")
            .populate("property", "title")
            .sort({ createdAt: -1 });

        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des messages reçus."
        });
    }
};

// Récupérer les messages envoyés
export const getSentMessages = async (req, res) => {
    try {
        const messages = await Message.find({
            sender: req.user.id
        })
            .populate("receiver", "name email")
            .populate("property", "title")
            .sort({ createdAt: -1 });

        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des messages envoyés."
        });
    }
};

// Marquer un message reçu comme lu
export const markMessageAsRead = async (req, res) => {
    try {
        const message = await Message.findOneAndUpdate(
            {
                _id: req.params.id,
                receiver: req.user.id
            },
            { isRead: true },
            { new: true }
        );

        if (!message) {
            return res.status(404).json({
                message: "Message introuvable."
            });
        }

        res.status(200).json({
            message: "Message marqué comme lu.",
            data: message
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la mise à jour du message."
        });
    }
};
