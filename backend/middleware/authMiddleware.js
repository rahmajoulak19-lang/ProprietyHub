
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    try {
        // Récupérer le token envoyé par React
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Accès refusé. Veuillez vous connecter."
            });
        }

        const token = authHeader.split(" ")[1];

        // Vérifier le token JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Rechercher l'utilisateur dans MongoDB
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Utilisateur introuvable."
            });
        }

        // Rendre l'utilisateur accessible au contrôleur
        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token invalide ou expiré."
        });
    }
};

export default protect;
