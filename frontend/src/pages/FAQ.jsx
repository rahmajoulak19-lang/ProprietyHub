
import { useEffect, useState } from "react";
import api from "../services/api";

function FAQ() {
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFAQs = async () => {
            try {
                const response = await api.get("/faqs");
                setFaqs(response.data);
            } catch (err) {
                setError("Impossible de charger les questions.");
            } finally {
                setLoading(false);
            }
        };

        fetchFAQs();
    }, []);

    return (
        <div className="faq-page">
            <h1>Foire Aux Questions</h1>
            <p>Retrouvez les réponses aux questions fréquentes sur ProprietyHub.</p>

            {loading && <p>Chargement...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && faqs.length === 0 && (
                <p>Aucune question disponible pour le moment.</p>
            )}

            <div className="faq-list">
                {faqs.map((faq) => (
                    <div className="faq-item" key={faq._id}>
                        <h3>{faq.question}</h3>
                        <p>{faq.answer}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FAQ;
