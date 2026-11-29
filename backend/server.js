
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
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
