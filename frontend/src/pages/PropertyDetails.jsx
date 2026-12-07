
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

    const [reviews, setReviews] = useState([]);
    const [reviewsLoading, setReviewsLoading] = useState(true);
    const [reviewsError, setReviewsError] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [reviewLoading, setReviewLoading] = useState(false);
    const [reviewError, setReviewError] = useState("");
    const [reviewSuccess, setReviewSuccess] = useState("");
    const [editingReviewId, setEditingReviewId] = useState(null);

    let currentUser = null;

    try {
        currentUser = JSON.parse(localStorage.getItem("user") || "null");
    } catch {
        currentUser = null;
    }

    const currentUserId = currentUser?._id || currentUser?.id;

    const fetchReviews = async () => {
        setReviewsLoading(true);
        setReviewsError("");

        try {
            const response = await api.get(`/reviews/property/${id}`);
            setReviews(response.data);
        } catch (err) {
            setReviewsError("Impossible de charger les avis.");
        } finally {
            setReviewsLoading(false);
        }
    };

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
        fetchReviews();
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

    const handleReviewSubmit = async (e) => {
        e.preventDefault();

        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        setReviewLoading(true);
        setReviewError("");
        setReviewSuccess("");

        try {
            if (editingReviewId) {
                await api.put(`/reviews/${editingReviewId}`, {
                    rating,
                    comment
                });

                setReviewSuccess("Votre avis a été modifié avec succès !");
            } else {
                await api.post("/reviews", {
                    property: id,
                    rating,
                    comment
                });

                setReviewSuccess("Votre avis a été ajouté avec succès !");
            }

            setRating(5);
            setComment("");
            setEditingReviewId(null);

            await fetchReviews();
        } catch (err) {
            if (err.response?.status === 401) {
                setReviewError("Connectez-vous pour publier un avis.");
            } else {
                setReviewError(
                    err.response?.data?.message ||
                    "Une erreur est survenue lors de l'enregistrement."
                );
            }
        } finally {
            setReviewLoading(false);
        }
    };

    const handleEditReview = (review) => {
        setEditingReviewId(review._id);
        setRating(review.rating);
        setComment(review.comment);
        setReviewError("");
        setReviewSuccess("");

        document.getElementById("review-form")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    const handleDeleteReview = async (reviewId) => {
        if (!window.confirm("Voulez-vous vraiment supprimer cet avis ?")) {
            return;
        }

        try {
            await api.delete(`/reviews/${reviewId}`);
            setReviewSuccess("Votre avis a été supprimé avec succès !");
            await fetchReviews();
        } catch (err) {
            setReviewError(
                err.response?.data?.message ||
                "Impossible de supprimer cet avis."
            );
        }
    };

    const cancelEdit = () => {
        setEditingReviewId(null);
        setRating(5);
        setComment("");
        setReviewError("");
        setReviewSuccess("");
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
                            {Number(property.price).toLocaleString("fr-FR")} DT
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
                        <p>{property.owner?.name || "Nom non disponible"}</p>
                        <p>{property.owner?.email || "Email non disponible"}</p>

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

                <section className="reviews-section">
                    <div className="reviews-heading">
                        <span className="section-label">AVIS DES UTILISATEURS</span>
                        <h2>⭐ Avis et évaluations</h2>
                        <p>Découvrez les expériences des utilisateurs sur ce bien.</p>
                    </div>

                    <form
                        id="review-form"
                        className="review-form"
                        onSubmit={handleReviewSubmit}
                    >
                        <h3>
                            {editingReviewId ? "Modifier mon avis" : "Donner votre avis"}
                        </h3>

                        <label>Votre note</label>

                        <div className="rating-input">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className={star <= rating ? "star active" : "star"}
                                    onClick={() => setRating(star)}
                                >
                                    ★
                                </button>
                            ))}
                        </div>

                        <label htmlFor="review-comment">Votre commentaire</label>

                        <textarea
                            id="review-comment"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Partagez votre expérience..."
                            rows="4"
                            required
                        />

                        {reviewError && (
                            <p className="message-error">{reviewError}</p>
                        )}

                        {reviewSuccess && (
                            <p className="contact-success">{reviewSuccess}</p>
                        )}

                        <div className="review-form-actions">
                            <button
                                type="submit"
                                className="mark-read-btn"
                                disabled={reviewLoading}
                            >
                                {reviewLoading
                                    ? "Enregistrement..."
                                    : editingReviewId
                                        ? "Enregistrer les modifications"
                                        : "Publier mon avis"}
                            </button>

                            {editingReviewId && (
                                <button
                                    type="button"
                                    className="cancel-review-btn"
                                    onClick={cancelEdit}
                                >
                                    Annuler
                                </button>
                            )}
                        </div>
                    </form>

                    <div className="reviews-list">
                        <h3>Les avis ({reviews.length})</h3>

                        {reviewsLoading && <p>Chargement des avis...</p>}

                        {reviewsError && (
                            <p className="message-error">{reviewsError}</p>
                        )}

                        {!reviewsLoading && !reviewsError && reviews.length === 0 && (
                            <p className="empty-message">
                                Aucun avis pour le moment. Soyez le premier à donner votre avis !
                            </p>
                        )}

                        {!reviewsLoading && reviews.map((review) => {
                            const reviewUserId =
                                typeof review.user === "object"
                                    ? review.user?._id
                                    : review.user;

                            const isOwner =
                                currentUserId &&
                                reviewUserId?.toString() === currentUserId.toString();

                            return (
                                <div className="review-card" key={review._id}>
                                    <div className="review-card-header">
                                        <div>
                                            <h4>
                                                👤 {review.user?.name || "Utilisateur"}
                                            </h4>

                                            <div className="review-stars">
                                                {"★".repeat(review.rating)}
                                                {"☆".repeat(5 - review.rating)}
                                            </div>
                                        </div>

                                        <span className="review-date">
                                            {new Date(review.createdAt).toLocaleDateString("fr-FR")}
                                        </span>
                                    </div>

                                    <p className="review-comment">{review.comment}</p>

                                    {isOwner && (
                                        <div className="review-actions">
                                            <button
                                                type="button"
                                                onClick={() => handleEditReview(review)}
                                            >
                                                 Modifier
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteReview(review._id)}
                                            >
                                                 Supprimer
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </section>
            </section>
        </div>
    );
}

export default PropertyDetails;
