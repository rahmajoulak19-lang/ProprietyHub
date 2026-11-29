
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function PropertyDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showContactForm, setShowContactForm] = useState(false);
    const [subject, setSubject] = useState("");
    const [content, setContent] = useState("");
    const [sending, setSending] = useState(false);
    const [success, setSuccess] = useState("");
    const [contactError, setContactError] = useState("");

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await api.get(`/properties/${id}`);
                setProperty(response.data);
            } catch (err) {
                setError("Impossible de récupérer les détails de cette annonce.");
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    const handleSendMessage = async (e) => {
        e.preventDefault();

        setSending(true);
        setContactError("");
        setSuccess("");

        try {
            await api.post("/messages", {
                propertyId: id,
                subject,
                content
            });

            setSuccess("Votre message a été envoyé avec succès !");
            setSubject("");
            setContent("");
            setShowContactForm(false);
        } catch (err) {
            if (err.response?.status === 401) {
                setContactError("Connectez-vous pour contacter le propriétaire.");
            } else {
                setContactError(
                    err.response?.data?.message ||
                    "Une erreur est survenue lors de l'envoi."
                );
            }
        } finally {
            setSending(false);
        }
    };

    if (loading) {
        return <p className="empty-message">Chargement des détails...</p>;
    }

    if (error) {
        return <p className="empty-message">{error}</p>;
    }

    if (!property) {
        return <p className="empty-message">Annonce introuvable.</p>;
    }

    return (
        <div className="app">
            <header className="navbar">
                <Link to="/" className="logo">
                    <span className="logo-icon">P</span>
                    <span>
                        Propriety<span className="logo-highlight">Hub</span>
                    </span>
                </Link>

                <Link to="/" className="login-btn">
                    ← Retour à l'accueil
                </Link>
            </header>

            <section className="properties-section">
                <div className="properties-heading">
                    <div>
                        <span className="section-label">
                            DÉCOUVREZ CE BIEN
                        </span>

                        <h2>{property.title}</h2>

                        <p>📍 {property.city}, Tunisie</p>
                    </div>
                </div>

                <div className="property-details-page">
                    <img
                        src={
                            property.image ||
                            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900"
                        }
                        alt={property.title}
                    />

                    <div className="property-details-content">
                        <h2>
                            {property.price.toLocaleString("fr-FR")} DT
                        </h2>

                        <p>
                            <strong>Type :</strong> {property.type}
                        </p>

                        <p>
                            <strong>Chambres :</strong> {property.rooms}
                        </p>

                        <p>
                            <strong>Superficie :</strong> {property.area} m²
                        </p>

                        <h3>Description</h3>
                        <p>{property.description}</p>

                        <h3>Propriétaire</h3>

                        <p>
                            {property.owner?.name || "Nom non disponible"}
                        </p>

                        <p>
                            {property.owner?.email || "Email non disponible"}
                        </p>

                        <button
                            className="login-btn contact-owner-btn"
                            onClick={() => {
                                if (!localStorage.getItem("token")) {
                                    navigate("/login");
                                    return;
                                }

                                setShowContactForm(!showContactForm);
                                setContactError("");
                                setSuccess("");
                            }}
                        >
                            ✉ Contacter le propriétaire
                        </button>

                        {success && (
                            <p className="contact-success">{success}</p>
                        )}

                        {contactError && (
                            <p className="message-error">{contactError}</p>
                        )}

                        {showContactForm && (
                            <form
                                className="contact-form"
                                onSubmit={handleSendMessage}
                            >
                                <h3>Envoyer un message</h3>

                                <label>Sujet</label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="Ex : Demande de renseignement"
                                    required
                                />

                                <label>Votre message</label>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="Écrivez votre message ici..."
                                    rows="5"
                                    required
                                />

                                <button
                                    type="submit"
                                    className="mark-read-btn"
                                    disabled={sending}
                                >
                                    {sending ? "Envoi..." : "Envoyer le message"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default PropertyDetails;
