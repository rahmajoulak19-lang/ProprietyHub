
import mongoose from "mongoose";

// Définition du schéma utilisateur
const userSchema = new mongoose.Schema({

    // Nom complet
    name: {
        type: String,
        required: true,
        trim: true
    },

    // Adresse email
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Mot de passe
    password: {
        type: String,
        required: true,
        minlength: 6
    },

    // Rôle de l'utilisateur
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    // Liste des annonces favorites
    favorites: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Property"
    }]

}, {
    timestamps: true
});

// Création du modèle
const User = mongoose.model("User", userSchema);

export default User;
