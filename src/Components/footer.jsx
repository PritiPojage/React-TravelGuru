import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">✈ TravelGuru</Link>
                    <p>Thoughtfully planned journeys, memorable destinations, and experiences that stay with you.</p>
                </div>

                <nav className="footer-links" aria-label="Footer navigation">
                    <h3>Explore</h3>
                    <Link to="/">Home</Link>
                    <Link to="/destinations">Destinations</Link>
                    <Link to="/about">About Us</Link>
                </nav>

                <nav className="footer-links" aria-label="Company navigation">
                    <h3>Company</h3>
                    <Link to="/careers">Careers</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                <div className="footer-contact">
                    <h3>Start your journey</h3>
                    <a href="mailto:hello@travelguru.com">hello@travelguru.com</a>
                    <div className="footer-social" aria-label="Social links">
                        <a href="#instagram" aria-label="Instagram">ig</a>
                        <a href="#facebook" aria-label="Facebook">f</a>
                        <a href="#pinterest" aria-label="Pinterest">p</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 TravelGuru. All rights reserved.</p>
                <div>
                    <a href="#privacy">Privacy</a>
                    <a href="#terms">Terms</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;