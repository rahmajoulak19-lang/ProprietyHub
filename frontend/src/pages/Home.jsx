
import { useEffect, useState } from "react";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Home() {
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || null;
        } catch {
            return null;
        }
    });

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setMenuOpen(false);
        navigate("/");
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("Tous");
    const [favorites, setFavorites] = useState([]);
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Charger les favoris de l'utilisateur connecté
    useEffect(() => {
        const fetchFavorites = async () => {
            if (!user) return;

            try {
                const token = localStorage.getItem("token");

                const response = await api.get("/favorites", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const favoriteIds = response.data.favorites.map(
                    property => property._id
                );

                setFavorites(favoriteIds);
            } catch (error) {
                console.error("Erreur lors du chargement des favoris :", error);
            }
        };

        fetchFavorites();
    }, [user]);

    // Charger les annonces
    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await api.get("/properties");
                setProperties(response.data);
            } catch (err) {
                setError("Impossible de charger les annonces.");
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    // Filtrer les propriétés
    const filteredProperties = properties.filter((property) => {
        const matchesSearch =
            property.city.toLowerCase().includes(search.toLowerCase()) ||
            property.title.toLowerCase().includes(search.toLowerCase());

        const matchesType =
            selectedType === "Tous" || property.type === selectedType;

        return matchesSearch && matchesType;
    });

    // Ajouter ou retirer un favori dans MongoDB
    const toggleFavorite = async (id) => {
        if (!user) {
            alert("Connectez-vous pour ajouter des favoris.");
            navigate("/login");
            return;
        }

        const token = localStorage.getItem("token");

        try {
            if (favorites.includes(id)) {
                await api.delete(`/favorites/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setFavorites(previousFavorites =>
                    previousFavorites.filter(favoriteId => favoriteId !== id)
                );
            } else {
                await api.post(`/favorites/${id}`, {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setFavorites(previousFavorites => [...previousFavorites, id]);
            }
        } catch (error) {
            console.error("Erreur favoris :", error);
            alert("Une erreur est survenue lors de la modification des favoris.");
        }
    };

    return (
        <div className="app">

            {/* Navigation */}
            <header className="navbar">

                <Link to="/" className="logo" onClick={closeMenu}>
                    <span className="logo-icon">P</span>
                    <span>
                        Propriety<span className="logo-highlight">Hub</span>
                    </span>
                </Link>

                {/* Bouton du menu mobile */}
                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Ouvrir le menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                {/* Liens de navigation */}
                <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
                    <a href="#home" onClick={closeMenu}>Accueil</a>
                    <a href="#properties" onClick={closeMenu}>Nos biens</a>
                    <a href="#about" onClick={closeMenu}>À propos</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                </nav>

                {/* Actions utilisateur */}
                <div className={`nav-actions ${menuOpen ? "open" : ""}`}>
                    {user ? (
                        <>
                            <span className="nav-user">
                                Bienvenue, {user.name || user.email}
                            </span>

                            {user.role === "admin" && (
                                <Link
                                    to="/admin"
                                    className="admin-nav-btn"
                                    onClick={closeMenu}
                                >
                                    Administration
                                </Link>
                            )}

                            <Link
                                to="/add-property"
                                className="register-btn"
                                onClick={closeMenu}
                            >
                                Publier une annonce
                            </Link>

                            <Link
                                to="/my-properties"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Mes annonces
                            </Link>

                            <Link
                                to="/favorites"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Mes favoris
                            </Link>

                            <Link
                                to="/profile"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Mon profil
                            </Link>

                            <Link
                                to="/messages"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Mes messages
                            </Link>

                            <button
                                className="register-btn"
                                onClick={handleLogout}
                            >
                                Déconnexion
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Connexion
                            </Link>

                            <Link
                                to="/register"
                                className="register-btn"
                                onClick={closeMenu}
                            >
                                Créer un compte
                            </Link>
                        </>
                    )}
                </div>
            </header>

            {/* Hero */}
            <section className="hero-section" id="home">
                <div className="hero-overlay"></div>

                <div className="hero-content">
                    <span className="hero-tag">
                        BIENVENUE CHEZ PROPRIETYHUB
                    </span>

                    <h1>
                        Trouvez le bien immobilier
                        <br />
                        <span>de vos rêves.</span>
                    </h1>

                    <p>
                        Découvrez une sélection de biens immobiliers
                        adaptés à votre style de vie et à votre budget.
                    </p>

                    <a href="#properties" className="hero-btn">
                        Découvrir nos biens <span>→</span>
                    </a>
                </div>

                <div className="hero-bottom">
                    <span>Votre projet immobilier commence ici.</span>
                    <span>01 / 04</span>
                </div>
            </section>

            {/* Recherche */}
            <section className="search-section">
                <div className="search-heading">
                    <span className="section-label">RECHERCHE IMMOBILIÈRE</span>
                    <h2>Quel bien recherchez-vous ?</h2>
                </div>

                <div className="search-box">
                    <div className="search-field">
                        <label>Ville ou mot-clé</label>
                        <input
                            type="text"
                            placeholder="Ex : Sousse, Tunis..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="search-field">
                        <label>Type de bien</label>
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                        >
                            <option value="Tous">Tous les biens</option>
                            <option value="Appartement">Appartement</option>
                            <option value="Villa">Villa</option>
                            <option value="Maison">Maison</option>
                            <option value="Terrain">Terrain</option>
                        </select>
                    </div>

                    <button
                        className="search-btn"
                        onClick={() =>
                            document.getElementById("properties").scrollIntoView({
                                behavior: "smooth"
                            })
                        }
                    >
                        Rechercher
                    </button>
                </div>
            </section>

            {/* Propriétés */}
            <section className="properties-section" id="properties">
                <div className="properties-heading">
                    <div>
                        <span className="section-label">NOTRE SÉLECTION</span>
                        <h2>Nos biens immobiliers</h2>
                        <p>Des propriétés sélectionnées pour vous.</p>
                    </div>

                    <span className="property-count">
                        {filteredProperties.length} biens disponibles
                    </span>
                </div>

                <div className="properties-grid">
                    {loading ? (
                        <p className="empty-message">
                            Chargement des annonces...
                        </p>
                    ) : error ? (
                        <p className="empty-message">{error}</p>
                    ) : filteredProperties.length > 0 ? (
                        filteredProperties.map((property) => (
                            <article className="property-card" key={property._id}>
                                <div className="property-image">
                                    <img
                                        src={property.image || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900"}
                                        alt={property.title}
                                    />

                                    <span className="property-type">
                                        {property.type}
                                    </span>

                                    <button
                                        className={`favorite-btn ${
                                            favorites.includes(property._id)
                                                ? "active"
                                                : ""
                                        }`}
                                        onClick={() => toggleFavorite(property._id)}
                                        aria-label="Ajouter aux favoris"
                                    >
                                        {favorites.includes(property._id) ? "♥" : "♡"}
                                    </button>
                                </div>

                                <div className="property-info">
                                    <span className="property-city">
                                        📍 {property.city}, Tunisie
                                    </span>

                                    <h3>{property.title}</h3>

                                    <div className="property-details">
                                        <span>🛏 {property.rooms} chambres</span>
                                        <span>📐 {property.area} m²</span>
                                    </div>

                                    <div className="property-footer">
                                        <div>
                                            <span className="price-label">Prix</span>
                                            <strong>
                                                {property.price.toLocaleString("fr-FR")} DT
                                            </strong>
                                        </div>

                                        <Link
                                            to={`/property/${property._id}`}
                                            className="details-btn"
                                        >
                                            Détails →
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <p className="empty-message">
                            Aucun bien ne correspond à votre recherche.
                        </p>
                    )}
                </div>
            </section>

            {/* À propos */}
            <section className="about-section" id="about">
                <div>
                    <span className="section-label">POURQUOI NOUS CHOISIR ?</span>
                    <h2>Votre confiance, notre priorité.</h2>
                </div>

                <p>
                    ProprietyHub vous accompagne dans votre recherche
                    immobilière avec une plateforme simple, moderne
                    et accessible.
                </p>
            </section>

            {/* Footer */}
            <footer id="contact">
                <a href="#" className="logo footer-logo">
                    <span className="logo-icon">P</span>
                    <span>
                        Propriety<span className="logo-highlight">Hub</span>
                    </span>
                </a>

                <p>© 2026 ProprietyHub. Tous droits réservés.</p>

                <a href="mailto:contact@proprietyhub.com">
                    Nous contacter
                </a>
            </footer>

        </div>
    );
}

export default Home;
