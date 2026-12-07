import express from "express";
//Autorise la communication entre frontend et backend selon la configuration CORS
import cors from "cors"; 
//Permet de lire les variables du fichier .env
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
//pour charger les variables d'environnement depuis le fichier .env
dotenv.config();

const app = express();

app.use(cors());
//permet à Express de lire les données envoyées au format JSON dans le corps des requêtes HTTP
app.use(express.json());
// Routes d'authentification
app.use("/api/auth", authRoutes);
// Routes des annonces immobilières
app.use("/api/properties", propertyRoutes);
// Routes des annonces favoris
app.use("/api/favorites", favoriteRoutes);
// Routes admin
app.use("/api/admin", adminRoutes);
// Routes de messagerie
app.use("/api/messages", messageRoutes);

app.use("/api/faqs", faqRoutes);

app.use("/api/reviews", reviewRoutes);
const PORT = process.env.PORT || 5000;

// Route principale
app.get("/", (req, res) => {
    res.send("Bienvenue sur le Backend de ProprietyHub !");
});

// Route de test
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Le serveur ProprietyHub fonctionne correctement"
    });
});

// Connexion MongoDB puis démarrage du serveur
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
};

startServer();
