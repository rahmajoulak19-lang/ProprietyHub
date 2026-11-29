import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function EditProperty() {
    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Récupérer les informations de l'annonce
    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await api.get(`/properties/${id}`);
                const property = response.data;

               setFormData({
    title: property.title,
    description: property.description,
    city: property.city,
    type: property.type
        ? property.type.charAt(0).toUpperCase() +
          property.type.slice(1).toLowerCase()
        : "Appartement",
    price: property.price,
    rooms: property.rooms,
    area: property.area,
    image: property.image || ""
});

            } catch (err) {
                setError("Impossible de récupérer cette annonce.");
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    // Modifier les valeurs du formulaire
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Envoyer les modifications
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await api.put(`/properties/${id}`, {
                ...formData,
                price: Number(formData.price),
                rooms: Number(formData.rooms),
                area: Number(formData.area)
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Annonce modifiée avec succès !");
            navigate("/my-properties");

      } catch (err) {
    console.error("Erreur modification :", err.response?.data || err);

    alert(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Erreur lors de la modification."
    );
}
    };

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="auth-page">
            <div className="auth-container">

                <Link to="/my-properties" className="back-home">
                    ← Retour à mes annonces
                </Link>

                <h2>Modifier mon annonce</h2>

                <form className="auth-form" onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Titre de l'annonce"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="city"
                        placeholder="Ville"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                    >
                        <option value="Appartement">Appartement</option>
                        <option value="Villa">Villa</option>
                        <option value="Maison">Maison</option>
                        <option value="Terrain">Terrain</option>
                    </select>

                    <input
                        type="number"
                        name="price"
                        placeholder="Prix en DT"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        required
                    />

                    <input
                        type="number"
                        name="rooms"
                        placeholder="Nombre de chambres"
                        value={formData.rooms}
                        onChange={handleChange}
                        min="0"
                        required
                    />

                    <input
                        type="number"
                        name="area"
                        placeholder="Superficie en m²"
                        value={formData.area}
                        onChange={handleChange}
                        min="1"
                        required
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="URL de l'image"
                        value={formData.image}
                        onChange={handleChange}
                    />

                    <button type="submit" className="auth-submit">
                        Enregistrer les modifications
                    </button>

                </form>
            </div>
        </div>
    );
}

export default EditProperty;