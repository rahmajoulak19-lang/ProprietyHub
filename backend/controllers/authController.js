import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Inscription d'un utilisateur
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Vérifier les champs obligatoires
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Tous les champs sont obligatoires"
            });
        }

        // Vérifier la longueur du mot de passe
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Le mot de passe doit contenir au moins 6 caractères"
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Cette adresse email est déjà utilisée"
            });
        }

        // Crypter le mot de passe (hachage)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Créer le nouvel utilisateur
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Générer un token JWT
        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(201).json({
            success: true,
            message: "Compte créé avec succès",
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error("Erreur inscription :", error);

        res.status(500).json({
            success: false,
            message: "Erreur lors de l'inscription"
        });
    }
};
// Connexion d'un utilisateur
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier les champs obligatoires
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email et mot de passe obligatoires"
            });
        }

        // Rechercher l'utilisateur par email
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Email ou mot de passe incorrect"
            });
        }

        // Vérifier le mot de passe
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Email ou mot de passe incorrect"
            });
        }

        // Générer un token JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Connexion réussie",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Erreur connexion :", error);

        res.status(500).json({
            success: false,
            message: "Erreur lors de la connexion"
        });
    }
};

 
// Consulter le profil de l'utilisateur connecté
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Utilisateur introuvable."
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error("Erreur profil :", error);

        res.status(500).json({
            success: false,
            message: "Erreur lors de la récupération du profil."
        });
    }
};

 
// Modifier le profil de l'utilisateur connecté
export const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Le nom et l'email sont obligatoires."
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Vérifier si l'email est déjà utilisé par un autre utilisateur
        const existingUser = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: req.user.id }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Cette adresse email est déjà utilisée."
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                name: name.trim(),
                email: normalizedEmail
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Utilisateur introuvable."
            });
        }

        res.status(200).json({
            success: true,
            message: "Profil modifié avec succès !",
            user
        });

    } catch (error) {
        console.error("Erreur modification profil :", error);

        res.status(500).json({
            success: false,
            message: "Erreur lors de la modification du profil."
        });
    }
};

 
// Modifier le mot de passe de l'utilisateur connecté
export const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Tous les champs sont obligatoires."
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Le nouveau mot de passe doit contenir au moins 6 caractères."
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Utilisateur introuvable."
            });
        }

        // Vérifier l'ancien mot de passe
        const isPasswordValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "L'ancien mot de passe est incorrect."
            });
        }

        // Crypter le nouveau mot de passe
        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        res.status(200).json({
            success: true,
            message: "Mot de passe modifié avec succès !"
        });

    } catch (error) {
        console.error("Erreur modification mot de passe :", error);

        res.status(500).json({
            success: false,
            message: "Erreur lors de la modification du mot de passe."
        });
    }
};
