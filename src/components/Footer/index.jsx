import "./index.css";

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-logo">Foodie</h2>
          <p>Delicious food, unforgettable experiences.</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: contact@foodie.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Hyderabad, India</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Foodie. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;