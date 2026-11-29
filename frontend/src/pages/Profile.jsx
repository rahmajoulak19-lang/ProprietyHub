
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await api.get("/auth/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUser(response.data.user);
            } catch (err) {
                setError("Impossible de charger votre profil.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const token = localStorage.getItem("token");

            const response = await api.put(
                "/auth/profile",
                {
                    name: user.name,
                    email: user.email
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUser(response.data.user);

            const storedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...storedUser,
                    ...response.data.user
                })
            );

            setMessage("Vos informations ont été mises à jour.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Une erreur est survenue."
            );
        }
    };

    if (loading) {
        return (
            <div className="ph-loading">
                Chargement du profil...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="ph-loading">
                {error || "Profil indisponible."}
            </div>
        );
    }

    return (
        <main className="ph-profile-page">
            <div className="ph-profile-content">

                <div className="ph-profile-top">
                    <Link to="/" className="ph-profile-back">
                        ← Retour à l'accueil
                    </Link>

                    <span className="ph-profile-breadcrumb">
                        MON COMPTE / PROFIL
                    </span>
                </div>

                <header className="ph-profile-heading">
                    <div>
                        <span className="ph-eyebrow">
                            ESPACE PERSONNEL
                        </span>

                        <h1>Mon profil</h1>

                        <p>
                            Consultez et gérez les informations de votre compte.
                        </p>
                    </div>
                </header>

                <section className="ph-profile-layout">

                    <aside className="ph-profile-sidebar">

                        <div className="ph-user-card">
                            <div className="ph-user-avatar">
                                {user.name?.charAt(0).toUpperCase()}
                            </div>

                            <h2>{user.name}</h2>
                            <p>{user.email}</p>

                            <span className="ph-user-role">
                                {user.role || "Utilisateur"}
                            </span>
                        </div>

                        <div className="ph-security-card">
                            <span className="ph-security-icon">♧</span>

                            <h3>Sécurité du compte</h3>

                            <p>
                                Protégez votre compte en utilisant
                                un mot de passe sécurisé.
                            </p>

                            <Link to="/change-password">
                                Modifier mon mot de passe →
                            </Link>
                        </div>

                    </aside>

                    <section className="ph-profile-panel">

                        <div className="ph-panel-heading">
                            <div>
                                <h2>Informations personnelles</h2>
                                <p>
                                    Modifiez les informations associées à votre compte.
                                </p>
                            </div>

                            <span className="ph-panel-label">
                                ÉDITION DU PROFIL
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

                        <form
                            onSubmit={handleUpdate}
                            className="ph-profile-form"
                        >
                            <div className="ph-form-field">
                                <label htmlFor="profile-name">
                                    Nom complet
                                </label>

                                <input
                                    id="profile-name"
                                    type="text"
                                    name="name"
                                    value={user.name || ""}
                                    onChange={handleChange}
                                    placeholder="Votre nom complet"
                                    required
                                />
                            </div>

                            <div className="ph-form-field">
                                <label htmlFor="profile-email">
                                    Adresse email
                                </label>

                                <input
                                    id="profile-email"
                                    type="email"
                                    name="email"
                                    value={user.email || ""}
                                    onChange={handleChange}
                                    placeholder="Votre adresse email"
                                    required
                                />
                            </div>

                            <div className="ph-form-field">
                                <label htmlFor="profile-role">
                                    Type de compte
                                </label>

                                <input
                                    id="profile-role"
                                    type="text"
                                    value={user.role || "user"}
                                    disabled
                                />
                            </div>

                            <div className="ph-form-footer">
                                <span>
                                    Vos informations restent confidentielles.
                                </span>

                                <button type="submit">
                                    Enregistrer les modifications
                                </button>
                            </div>
                        </form>

                    </section>

                </section>

            </div>
        </main>
    );
}

export default Profile;
