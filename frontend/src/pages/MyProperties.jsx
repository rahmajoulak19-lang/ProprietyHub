import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function MyProperties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Voulez-vous vraiment supprimer cette annonce ?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const token = localStorage.getItem("token");

        await api.delete(`/properties/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setProperties((previousProperties) =>
            previousProperties.filter((property) => property._id !== id)
        );

        alert("Annonce supprimée avec succès !");

    } catch (error) {
        alert("Erreur lors de la suppression de l'annonce.");
    }
};

    useEffect(() => {
        const fetchMyProperties = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await api.get("/properties/my-properties", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setProperties(response.data);

            } catch (err) {
                setError("Impossible de récupérer vos annonces.");
            } finally {
                setLoading(false);
            }
        };

        fetchMyProperties();
    }, []);

    return (
        <div className="app">
            <header className="navbar">
                <Link to="/" className="logo">
                    <span className="logo-icon">P</span>
                    <span>Propriety<span className="logo-highlight">Hub</span></span>
                </Link>

                <Link to="/" className="login-btn">
                    Retour à l'accueil
                </Link>
            </header>

            <section className="properties-section">
                <div className="properties-heading">
                    <div>
                        <span className="section-label">ESPACE PERSONNEL</span>
                        <h2>Mes annonces</h2>
                        <p>Gérez les biens immobiliers que vous avez publiés.</p>
                    </div>
                </div>

                {loading ? (
                    <p>Chargement de vos annonces...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : properties.length === 0 ? (
                    <p>Vous n'avez publié aucune annonce.</p>
                ) : (
                    <div className="properties-grid">
                        {properties.map((property) => (
                            <article className="property-card" key={property._id}>
                                <div className="property-image">
                                    <img
                                        src={property.image || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900"}
                                        alt={property.title}
                                    />
                                    <span className="property-type">
                                        {property.type}
                                    </span>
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

                                    <strong>
                                        {property.price.toLocaleString("fr-FR")} DT
                                    </strong>

                                    <Link
                                        to={`/property/${property._id}`}
                                        className="details-btn"
                                    >
                                        Voir les détails →
                                    </Link>
                                    <Link
    to={`/edit-property/${property._id}`}
    className="edit-btn"
>
    Modifier
</Link>
                                    <button
    className="delete-btn"
    onClick={() => handleDelete(property._id)}
>
    Supprimer
</button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default MyProperties;