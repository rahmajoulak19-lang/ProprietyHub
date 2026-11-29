
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function Messages() {
    const [receivedMessages, setReceivedMessages] = useState([]);
    const [sentMessages, setSentMessages] = useState([]);
    const [activeTab, setActiveTab] = useState("received");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchMessages = async () => {
        try {
            const [receivedResponse, sentResponse] = await Promise.all([
                api.get("/messages/received"),
                api.get("/messages/sent")
            ]);

            setReceivedMessages(receivedResponse.data);
            setSentMessages(sentResponse.data);
        } catch (err) {
            setError("Impossible de récupérer les messages.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const markAsRead = async (messageId) => {
        try {
            await api.put(`/messages/${messageId}/read`);

            setReceivedMessages((previousMessages) =>
                previousMessages.map((message) =>
                    message._id === messageId
                        ? { ...message, isRead: true }
                        : message
                )
            );
        } catch (err) {
            setError("Impossible de marquer le message comme lu.");
        }
    };

    const messages =
        activeTab === "received"
            ? receivedMessages
            : sentMessages;

    if (loading) {
        return <p className="empty-message">Chargement des messages...</p>;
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
                            VOTRE ESPACE PERSONNEL
                        </span>
                        <h2>Ma messagerie</h2>
                        <p>Consultez vos échanges sur ProprietyHub.</p>
                    </div>
                </div>

                <div className="messages-tabs">
                    <button
                        className={activeTab === "received" ? "active" : ""}
                        onClick={() => setActiveTab("received")}
                    >
                        Messages reçus ({receivedMessages.length})
                    </button>

                    <button
                        className={activeTab === "sent" ? "active" : ""}
                        onClick={() => setActiveTab("sent")}
                    >
                        Messages envoyés ({sentMessages.length})
                    </button>
                </div>

                {error && <p className="message-error">{error}</p>}

                {messages.length === 0 ? (
                    <p className="empty-message">
                        Aucun message dans cette section.
                    </p>
                ) : (
                    <div className="messages-list">
                        {messages.map((message) => (
                            <div className="message-card" key={message._id}>
                                <div className="message-card-header">
                                    <h3>{message.subject}</h3>

                                    {activeTab === "received" && (
                                        <span
                                            className={
                                                message.isRead
                                                    ? "message-status read"
                                                    : "message-status unread"
                                            }
                                        >
                                            {message.isRead
                                                ? "Lu"
                                                : "Non lu"}
                                        </span>
                                    )}
                                </div>

                                <p>
                                    <strong>
                                        {activeTab === "received"
                                            ? "Expéditeur : "
                                            : "Destinataire : "}
                                    </strong>

                                    {activeTab === "received"
                                        ? message.sender?.name
                                        : message.receiver?.name}
                                </p>

                                <p>
                                    <strong>Annonce : </strong>
                                    {message.property?.title ||
                                        "Annonce indisponible"}
                                </p>

                                <p className="message-content">
                                    {message.content}
                                </p>

                                <p className="message-date">
                                    {new Date(message.createdAt).toLocaleString(
                                        "fr-FR"
                                    )}
                                </p>

                                {activeTab === "received" &&
                                    !message.isRead && (
                                        <button
                                            className="mark-read-btn"
                                            onClick={() =>
                                                markAsRead(message._id)
                                            }
                                        >
                                            Marquer comme lu
                                        </button>
                                    )}
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Messages;
