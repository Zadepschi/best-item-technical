
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

import styles from './Footer.module.scss';

const companyLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Hardware', path: '/hardware' },
  { label: 'Software', path: '/software' },
  { label: 'Solutions', path: '/solutions' },
];

const serviceLinks = [
  { label: 'IT Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Contact Us', path: '/contact' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerTop}>
          <div className={styles.brandColumn}>
            <Link to="/" className={styles.logo}>
              <span>BEST ITEM</span>
              <strong>TECHNICAL</strong>
            </Link>

            <p className={styles.description}>
              Professional technology solutions for modern businesses.
              Hardware, software and IT expertise built around your needs.
            </p>

            <Link to="/contact" className={styles.ctaLink}>
              Let's work together
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className={styles.linkColumn}>
            <h3>Company</h3>
            {companyLinks.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className={styles.linkColumn}>
            <h3>Explore</h3>
            {serviceLinks.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className={styles.contactColumn}>
            <h3>Get in Touch</h3>

            <p>
              <Mail size={17} />
              <span>Contact us for business inquiries</span>
            </p>

            <p>
              <Phone size={17} />
              <span>Talk to our team</span>
            </p>

            <p>
              <MapPin size={17} />
              <span>Serving businesses with technology solutions</span>
            </p>

            <Link to="/contact" className={styles.contactLink}>
              Contact Us <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>
            © {new Date().getFullYear()} Best Item Technical. All rights reserved.
          </p>

          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}