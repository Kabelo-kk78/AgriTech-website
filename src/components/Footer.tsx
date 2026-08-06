import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4 style={{ gap: '0.6rem' }}>
            <img src="/logo.jpeg" alt="AgriSeta" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
            AgriSeta
          </h4>
          <p>Smart solutions for sustainable agriculture. Empowering farmers, agribusiness, and communities worldwide.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link href="/services/smart-farming">Smart Farming</Link></li>
            <li><Link href="/services/water-management">Water Management</Link></li>
            <li><Link href="/services/community-hubs">Community Hubs</Link></li>
            <li><Link href="/services/agri-finance">Agri-Finance</Link></li>
            <li><Link href="/services/soil-health">Soil Health</Link></li>
            <li><Link href="/services/marketplace">Farm Marketplace</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Policies</h4>
          <ul>
            <li><Link href="/utilities/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/utilities/terms-of-service">Terms of Service</Link></li>
            <li><Link href="/utilities/refund-policy">Refund Policy</Link></li>
            <li><Link href="/utilities/cookie-policy">Cookie Policy</Link></li>
            <li><Link href="/utilities/accessibility">Accessibility</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AgriSeta. All rights reserved.</p>
      </div>
    </footer>
  );
}
