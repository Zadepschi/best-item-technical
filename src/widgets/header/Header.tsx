
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';

import styles from './Header.module.scss';

const navigation = [
  { label: 'Hardware', path: '/hardware' },
  { label: 'Software', path: '/software' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'About Us', path: '/about' },
   { label: 'Contact', path: '/contact' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <p>Professional IT Hardware & Software Solutions</p>

          <Link to="/contact" className={styles.topLink}>
            Talk to a specialist <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className={styles.mainHeader}>
        <div className={styles.container}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoMain}>BEST ITEM</span>
            <span className={styles.logoAccent}>TECHNICAL</span>
          </Link>

          <a href="tel:+10000000000" className={styles.phoneLink}>
            <Phone size={18} />
            <span>Talk to our team</span>
          </a>

          <Link to="/contact" className={styles.quoteButton}>
            Request a Quote
            <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
          >
            {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <nav
        id="main-navigation"
        className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}
      >
        <div className={styles.container}>
          <div className={styles.navLinks}>
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <Link
            to="/contact"
            className={styles.mobileQuoteButton}
            onClick={closeMenu}
          >
            Request a Quote <ArrowUpRight size={16} />
          </Link>
        </div>
      </nav>
    </header>
  );
}