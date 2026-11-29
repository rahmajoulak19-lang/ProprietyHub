
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/register", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Impossible de créer le compte."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">

                <Link to="/" className="auth-logo">
                    Propriety<span>Hub</span>
                </Link>

                <div className="auth-heading">
                    <span className="section-label">
                        REJOIGNEZ NOTRE COMMUNAUTÉ
                    </span>

                    <h1>Créer un compte</h1>

                    <p className="auth-subtitle">
                        Créez votre compte et découvrez tous les services
                        de ProprietyHub.
                    </p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <label>
                        Nom complet
                        <input
                            type="text"
                            name="name"
                            placeholder="Votre nom complet"
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                        />
                    </label>

                    <label>
                        Adresse email
                        <input
                            type="email"
                            name="email"
                            placeholder="exemple@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                    </label>

                    <label>
                        Mot de passe
                        <input
                            type="password"
                            name="password"
                            placeholder="Minimum 6 caractères"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            minLength={6}
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Création..." : "Créer mon compte"}
                    </button>
                </form>

                <p className="auth-footer">
                    Vous avez déjà un compte ?
                    {" "}
                    <Link to="/login">Se connecter</Link>
                </p>

                <Link to="/" className="back-home">
                    ← Retour à l'accueil
                </Link>

            </div>
        </div>
    );
}

export default Register;
