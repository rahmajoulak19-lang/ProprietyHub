
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (newPassword !== confirmPassword) {
            setError("Les nouveaux mots de passe ne correspondent pas.");
            return;
        }

        if (newPassword.length < 6) {
            setError("Le nouveau mot de passe doit contenir au moins 6 caractères.");
            return;
        }

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await api.put(
                "/auth/change-password",
                {
                    currentPassword,
                    newPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Erreur lors de la modification du mot de passe."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="ph-profile-page">
            <div className="ph-profile-content">

                <div className="ph-profile-top">
                    <Link to="/profile" className="ph-profile-back">
                        ← Retour à mon profil
                    </Link>

                    <span className="ph-profile-breadcrumb">
                        MON COMPTE / SÉCURITÉ
                    </span>
                </div>

                <header className="ph-profile-heading">
                    <div>
                        <span className="ph-eyebrow">
                            PROTECTION DU COMPTE
                        </span>

                        <h1>Sécurité du compte</h1>

                        <p>
                            Modifiez votre mot de passe pour protéger votre espace personnel.
                        </p>
                    </div>
                </header>

                <section className="ph-profile-layout">

                    <aside className="ph-profile-sidebar">

                        <div className="ph-security-card ph-password-info">
                            <div className="ph-user-avatar">
                                <span>♧</span>
                            </div>

                            <h3>Votre sécurité avant tout</h3>

                            <p>
                                Un mot de passe personnel et difficile à deviner
                                contribue à protéger vos informations.
                            </p>
                        </div>

                    </aside>

                    <section className="ph-profile-panel">

                        <div className="ph-panel-heading">
                            <div>
                                <h2>Modifier le mot de passe</h2>
                                <p>
                                    Saisissez votre ancien mot de passe puis choisissez le nouveau.
                                </p>
                            </div>

                            <span className="ph-panel-label">
                                SÉCURITÉ
                            </span>
                        </div>

                        {message && (
                            <div className="profile-success">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="profile-error">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="ph-profile-form">

                            <div className="ph-form-field">
                                <label htmlFor="current-password">
                                    Mot de passe actuel
                                </label>

                                <input
                                    id="current-password"
                                    type="password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    placeholder="Saisissez votre mot de passe actuel"
                                    required
                                />
                            </div>

                            <div className="ph-form-field">
                                <label htmlFor="new-password">
                                    Nouveau mot de passe
                                </label>

                                <input
                                    id="new-password"
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Minimum 6 caractères"
                                    minLength="6"
                                    required
                                />
                            </div>

                            <div className="ph-form-field">
                                <label htmlFor="confirm-password">
                                    Confirmer le nouveau mot de passe
                                </label>

                                <input
                                    id="confirm-password"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirmez votre nouveau mot de passe"
                                    minLength="6"
                                    required
                                />
                            </div>

                            <div className="ph-form-footer">
                                <span>
                                    Votre mot de passe est stocké de manière sécurisée.
                                </span>

                                <button type="submit" disabled={loading}>
                                    {loading ? "Modification..." : "Modifier le mot de passe"}
                                </button>
                            </div>

                        </form>
                    </section>

                </section>
            </div>
        </main>
    );
}

export default ChangePassword;
