
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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
            const response = await api.post("/auth/login", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Impossible de se connecter au serveur."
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
                    <span className="section-label">VOTRE ESPACE PERSONNEL</span>
                    <h1>Bienvenue !</h1>
                    <p className="auth-subtitle">
                        Connectez-vous à votre compte pour accéder à ProprietyHub.
                    </p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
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
                            placeholder="Votre mot de passe"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Connexion..." : "Se connecter"}
                    </button>
                </form>

                <p className="auth-footer">
                    Vous n'avez pas de compte ?
                    {" "}
                    <Link to="/register">Créer un compte</Link>
                </p>

                <Link to="/" className="back-home">
                    ← Retour à l'accueil
                </Link>

            </div>
        </div>
    );
}

export default Login;
