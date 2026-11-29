
import Property from "../models/Property.js";

// Ajouter une nouvelle annonce
export const createProperty = async (req, res) => {
    try {
        const {
            title,
            description,
            city,
            type,
            price,
            rooms,
            area,
            image
        } = req.body;

        const property = await Property.create({
            title,
            description,
            city,
            type,
            price,
            rooms,
            area,
            image,
            owner: req.user.id
        });

        res.status(201).json({
            message: "Annonce ajoutée avec succès !",
            property
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de l'ajout de l'annonce.",
            error: error.message
        });
    }
};

// Récupérer toutes les annonces
export const getProperties = async (req, res) => {
    try {
        const properties = await Property.find()
            .populate("owner", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(properties);

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des annonces.",
            error: error.message
        });
    }
};
// Récupérer les détails d'une annonce par son ID
export const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id)
            .populate("owner", "name email");

        if (!property) {
            return res.status(404).json({
                message: "Annonce introuvable."
            });
        }

        res.status(200).json(property);

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération de l'annonce.",
            error: error.message
        });
    }
};
// Récupérer les annonces de l'utilisateur connecté
export const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({
            owner: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(properties);

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération de vos annonces.",
            error: error.message
        });
    }
};
// Supprimer une annonce
export const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findOne({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!property) {
            return res.status(404).json({
                message: "Annonce introuvable ou accès refusé."
            });
        }

        await property.deleteOne();

        res.status(200).json({
            message: "Annonce supprimée avec succès."
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression.",
            error: error.message
        });
    }
};
// Modifier une annonce
export const updateProperty = async (req, res) => {
    try {
        const { title, description, city, type, price, rooms, area, image } = req.body;

        const property = await Property.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user.id
            },
            {
                title,
                description,
                city,
                type,
                price,
                rooms,
                area,
                image
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!property) {
            return res.status(404).json({
                message: "Annonce introuvable ou accès refusé."
            });
        }

        res.status(200).json({
            message: "Annonce modifiée avec succès !",
            property
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la modification de l'annonce.",
            error: error.message
        });
    }
};