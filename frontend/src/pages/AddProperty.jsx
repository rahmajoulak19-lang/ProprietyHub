
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function AddProperty() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        city: "",
        type: "Appartement",
        price: "",
        rooms: "",
        area: "",
        image: ""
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
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            await api.post("/properties", {
                ...formData,
                price: Number(formData.price),
                rooms: Number(formData.rooms),
                area: Number(formData.area)
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Votre annonce a été publiée avec succès !");
            navigate("/");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Erreur lors de la publication de l'annonce."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container property-form-container">

                <Link to="/" className="back-home">
                    ← Retour à l'accueil
                </Link>

                <h1>Publier un bien</h1>

                <p className="auth-subtitle">
                    Présentez votre bien immobilier aux futurs acheteurs.
                </p>

                {error && (
                    <div className="auth-error">{error}</div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>

                    <label>
                        Titre de l'annonce
                        <input
                            type="text"
                            name="title"
                            placeholder="Ex : Belle villa à Sousse"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Description
                        <textarea
                            name="description"
                            placeholder="Décrivez votre bien..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="4"
                        />
                    </label>

                    <label>
                        Ville
                        <input
                            type="text"
                            name="city"
                            placeholder="Ex : Sousse"
                            value={formData.city}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Type de bien
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                        >
                            <option value="Appartement">Appartement</option>
                            <option value="Villa">Villa</option>
                            <option value="Maison">Maison</option>
                            <option value="Terrain">Terrain</option>
                        </select>
                    </label>

                    <label>
                        Prix (DT)
                        <input
                            type="number"
                            name="price"
                            min="0"
                            placeholder="Ex : 250000"
                            value={formData.price}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Nombre de chambres
                        <input
                            type="number"
                            name="rooms"
                            min="0"
                            placeholder="Ex : 3"
                            value={formData.rooms}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Surface (m²)
                        <input
                            type="number"
                            name="area"
                            min="1"
                            placeholder="Ex : 150"
                            value={formData.area}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        URL de l'image (facultatif)
                        <input
                            type="url"
                            name="image"
                            placeholder="https://exemple.com/image.jpg"
                            value={formData.image}
                            onChange={handleChange}
                        />
                    </label>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Publication..." : "Publier l'annonce"}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AddProperty;
