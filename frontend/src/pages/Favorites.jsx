
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavorites = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await api.get("/favorites", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setFavorites(response.data.favorites);
            } catch (error) {
                console.error("Erreur :", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, []);

    const handleRemove = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await api.delete(`/favorites/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setFavorites(previous =>
                previous.filter(property => property._id !== id)
            );

        } catch (error) {
            console.error("Erreur :", error);
            alert("Impossible de retirer ce favori.");
        }
    };

    return (
        <div className="favorites-page">

            <header className="favorites-header">
                <Link to="/" className="favorites-back">
                    ← Retour à l'accueil
                </Link>

                <span className="section-label">VOTRE SÉLECTION PERSONNELLE</span>

                <h1>Mes favoris <span>♥</span></h1>

                <p>Retrouvez ici les biens immobiliers qui vous intéressent.</p>
            </header>

            <main className="favorites-container">

                {loading ? (
                    <p className="favorites-message">
                        Chargement de vos favoris...
                    </p>
                ) : favorites.length === 0 ? (
                    <div className="favorites-empty">
                        <div className="empty-heart">♡</div>
                        <h2>Aucun favori pour le moment</h2>
                        <p>
                            Explorez nos annonces et ajoutez les biens
                            qui vous plaisent à vos favoris.
                        </p>
                        <Link to="/" className="favorites-explore-btn">
                            Découvrir les annonces →
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="favorites-count">
                            {favorites.length} bien(s) enregistré(s)
                        </div>

                        <div className="favorites-grid">
                            {favorites.map(property => (
                                <article
                                    className="favorite-card"
                                    key={property._id}
                                >
                                    <div className="favorite-card-image">
                                        <img
                                            src={
                                                property.image ||
                                                "https://placehold.co/600x400?text=Immobilier"
                                            }
                                            alt={property.title}
                                        />

                                        <span className="favorite-card-type">
                                            {property.type}
                                        </span>

                                        <span className="favorite-card-heart">
                                            ♥
                                        </span>
                                    </div>

                                    <div className="favorite-card-content">

                                        <span className="favorite-card-city">
                                            📍 {property.city}, Tunisie
                                        </span>

                                        <h3>{property.title}</h3>

                                        <div className="favorite-card-details">
                                            <span>🛏 {property.rooms} chambres</span>
                                            <span>📐 {property.area} m²</span>
                                        </div>

                                        <div className="favorite-card-footer">
                                            <div className="favorite-price">
                                                <small>Prix du bien</small>
                                                <strong>
                                                    {Number(property.price).toLocaleString("fr-FR")} DT
                                                </strong>
                                            </div>

                                            <button
                                                className="favorite-remove-btn"
                                                onClick={() => handleRemove(property._id)}
                                            >
                                                Retirer ♥
                                            </button>
                                        </div>

                                        <Link
                                            to={`/property/${property._id}`}
                                            className="favorite-details-btn"
                                        >
                                            Voir les détails →
                                        </Link>

                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}

            </main>
        </div>
    );
}

export default Favorites;
