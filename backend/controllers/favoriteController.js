
import User from "../models/User.js";

// Ajouter une annonce aux favoris
export const addFavorite = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable."
            });
        }

        const propertyId = req.params.id;

        // Vérifier si l'annonce existe déjà dans les favoris
        if (user.favorites.includes(propertyId)) {
            return res.status(400).json({
                message: "Cette annonce est déjà dans vos favoris."
            });
        }

        user.favorites.push(propertyId);
        await user.save();

        res.status(200).json({
            message: "Annonce ajoutée aux favoris !",
            favorites: user.favorites
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de l'ajout aux favoris.",
            error: error.message
        });
    }
};

// Retirer une annonce des favoris
export const removeFavorite = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable."
            });
        }

        const propertyId = req.params.id;

        user.favorites = user.favorites.filter(
            id => id.toString() !== propertyId
        );

        await user.save();

        res.status(200).json({
            message: "Annonce retirée des favoris !",
            favorites: user.favorites
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression du favori.",
            error: error.message
        });
    }
};

// Consulter les annonces favorites
export const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate("favorites");

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable."
            });
        }

        res.status(200).json({
            favorites: user.favorites
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des favoris.",
            error: error.message
        });
    }
};
