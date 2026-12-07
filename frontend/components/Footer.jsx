
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <h2>ProprietyHub</h2>
                    <p>
                        Votre plateforme pour trouver et publier
                        des annonces immobilières facilement.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Liens utiles</h3>
                    <Link to="/">Accueil</Link>
                    <Link to="/faq">Questions fréquentes</Link>
                </div>

                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p>Besoin d'aide ? Consultez notre FAQ.</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} ProprietyHub. Tous droits réservés.</p>
            </div>
        </footer>
    );
}

export default Footer;
