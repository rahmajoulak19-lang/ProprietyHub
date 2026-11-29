
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function AdminDashboard() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProperties: 0
    });

    const [users, setUsers] = useState([]);
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Supprimer un utilisateur
    const handleDeleteUser = async (userId) => {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer cet utilisateur et toutes ses annonces ?"
        );

        if (!confirmation) return;

        try {
            const token = localStorage.getItem("token");

            await api.delete(`/admin/users/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const deletedProperties = properties.filter(
                property => property.owner?._id === userId
            );

            setUsers(prev => prev.filter(user => user._id !== userId));

            setProperties(prev =>
                prev.filter(property => property.owner?._id !== userId)
            );

            setStats(prev => ({
                totalUsers: prev.totalUsers - 1,
                totalProperties: prev.totalProperties - deletedProperties.length
            }));

            alert("Utilisateur supprimé avec succès !");

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Erreur lors de la suppression."
            );
        }
    };

    // Supprimer une annonce
    const handleDeleteProperty = async (propertyId) => {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer cette annonce ?"
        );

        if (!confirmation) return;

        try {
            const token = localStorage.getItem("token");

            await api.delete(`/admin/properties/${propertyId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProperties(prev =>
                prev.filter(property => property._id !== propertyId)
            );

            setStats(prev => ({
                ...prev,
                totalProperties: prev.totalProperties - 1
            }));

            alert("Annonce supprimée avec succès !");

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Erreur lors de la suppression de l'annonce."
            );
        }
    };

    // Modifier le rôle d'un utilisateur
    const handleChangeRole = async (userId, newRole) => {
        const confirmation = window.confirm(
            `Voulez-vous vraiment attribuer le rôle "${newRole}" à cet utilisateur ?`
        );

        if (!confirmation) return;

        try {
            const token = localStorage.getItem("token");

            const response = await api.put(
                `/admin/users/${userId}/role`,
                { role: newRole },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(prev =>
                prev.map(user =>
                    user._id === userId ? response.data.user : user
                )
            );

            alert("Rôle modifié avec succès !");

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Erreur lors de la modification du rôle."
            );
        }
    };

    // Charger les données administrateur
    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const token = localStorage.getItem("token");

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const [statsResponse, usersResponse, propertiesResponse] =
                    await Promise.all([
                        api.get("/admin/stats", config),
                        api.get("/admin/users", config),
                        api.get("/admin/properties", config)
                    ]);

                setStats(statsResponse.data);
                setUsers(usersResponse.data);
                setProperties(propertiesResponse.data);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Impossible de charger les données administrateur."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAdminData();
    }, []);

    if (loading) {
        return <div className="ph-loading">Chargement du tableau de bord...</div>;
    }

    if (error) {
        return <div className="ph-loading">{error}</div>;
    }

    return (
        <main className="admin-page">
            <div className="admin-container">

                <div className="admin-top">
                    <Link to="/" className="ph-profile-back">
                        ← Retour à l'accueil
                    </Link>
                    <span className="admin-label">ESPACE ADMINISTRATION</span>
                </div>

                <header className="admin-heading">
                    <span className="ph-eyebrow">PROPRIETYHUB</span>
                    <h1>Tableau de bord</h1>
                    <p>Gérez les utilisateurs et les annonces de la plateforme.</p>
                </header>

                <section className="admin-stats">
                    <div className="admin-stat-card">
                        <span>Utilisateurs</span>
                        <strong>{stats.totalUsers}</strong>
                        <small>Comptes enregistrés</small>
                    </div>

                    <div className="admin-stat-card">
                        <span>Annonces immobilières</span>
                        <strong>{stats.totalProperties}</strong>
                        <small>Biens publiés</small>
                    </div>
                </section>

                <section className="admin-section">
                    <div className="admin-section-heading">
                        <h2>Gestion des utilisateurs</h2>
                        <span>{users.length} utilisateurs</span>
                    </div>

                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Nom</th>
                                    <th>Email</th>
                                    <th>Rôle</th>
                                    <th>Date d'inscription</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map(user => (
                                    <tr key={user._id}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <select
                                                className="admin-role-select"
                                                value={user.role}
                                                onChange={(e) =>
                                                    handleChangeRole(user._id, e.target.value)
                                                }
                                                disabled={
                                                    user._id ===
                                                    JSON.parse(localStorage.getItem("user"))?._id
                                                }
                                            >
                                                <option value="user">Utilisateur</option>
                                                <option value="admin">Administrateur</option>
                                            </select>
                                        </td>
                                        <td>
                                            {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                                        </td>
                                        <td>
                                            <button
                                                className="admin-delete-btn"
                                                onClick={() => handleDeleteUser(user._id)}
                                            >
                                                Supprimer
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="admin-section">
                    <div className="admin-section-heading">
                        <h2>Toutes les annonces</h2>
                        <span>{properties.length} annonces</span>
                    </div>

                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Titre</th>
                                    <th>Ville</th>
                                    <th>Type</th>
                                    <th>Prix</th>
                                    <th>Propriétaire</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {properties.map(property => (
                                    <tr key={property._id}>
                                        <td>{property.title}</td>
                                        <td>{property.city}</td>
                                        <td>{property.type}</td>
                                        <td>
                                            {property.price.toLocaleString("fr-FR")} DT
                                        </td>
                                        <td>
                                            {property.owner?.name || "Inconnu"}
                                        </td>
                                        <td>
                                            <button
                                                className="admin-delete-btn"
                                                onClick={() =>
                                                    handleDeleteProperty(property._id)
                                                }
                                            >
                                                Supprimer
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

            </div>
        </main>
    );
}

export default AdminDashboard;
