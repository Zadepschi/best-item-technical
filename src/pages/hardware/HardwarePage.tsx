
import { ArrowRight, Phone, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

import styles from './HardwarePage.module.scss';

const categories = [
  {
    title: 'Computers',
    slug: 'computers',
    description:
      'Business laptops, desktops, mobile workstations, and tablets for professional environments.',
  },
  {
    title: 'Computer Accessories',
    slug: 'computer-accessories',
    description:
      'Docking stations, keyboards, mice, headsets, webcams, and essential workplace accessories.',
  },
  {
    title: 'Monitors & Displays',
    slug: 'monitors-displays',
    description:
      'Professional monitors, 4K displays, USB-C screens, ultra-wide monitors, and conference displays.',
  },
  {
    title: 'Networking',
    slug: 'networking',
    description:
      'Network switches, routers, wireless access points, firewalls, and business connectivity solutions.',
  },
  {
    title: 'Storage & Hard Drives',
    slug: 'storage-hard-drives',
    description:
      'Internal and external SSDs, hard drives, NAS systems, and enterprise storage solutions.',
  },
  {
    title: 'Servers & Server Management',
    slug: 'servers',
    description:
      'Rack servers, tower servers, blade systems, and enterprise infrastructure for business workloads.',
  },
  {
    title: 'Printers & Supplies',
    slug: 'printers-supplies',
    description:
      'Laser and inkjet printers, multifunction devices, scanners, toner, and printing supplies.',
  },
  {
    title: 'Phones & Video Conferencing',
    slug: 'phones-video-conferencing',
    description:
      'Business IP phones, conference room systems, video equipment, and communication accessories.',
  },
  {
    title: 'Power & UPS',
    slug: 'power-ups',
    description:
      'Uninterruptible power supplies, rack PDUs, surge protection, and power management equipment.',
  },
  {
    title: 'Point of Sale',
    slug: 'point-of-sale',
    description:
      'POS terminals, receipt printers, barcode scanners, cash drawers, and payment hardware.',
  },
  {
    title: 'Cables & Connectors',
    slug: 'cables-connectors',
    description:
      'HDMI, DisplayPort, USB-C, Ethernet, Thunderbolt, and power cables for business installations.',
  },
  {
    title: 'Electronics',
    slug: 'electronics',
    description:
      'Projectors, headphones, cameras, streaming devices, and other professional electronics.',
  },
];

export function HardwarePage() {
  return (
    <main className={styles.hardwarePage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Hardware</span>
          <span>/</span>
          <span>All Categories</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              HARDWARE CATALOG
            </span>

            <h1>
              IT hardware for
              <br />
              <span>modern business.</span>
            </h1>

            <p className={styles.heroDescription}>
              Best Item Technical helps businesses source reliable IT
              hardware from leading manufacturers and distribution
              partners. From individual devices to complete infrastructure,
              we help you find the right equipment for your needs.
            </p>

            <div className={styles.heroActions}>
              <Link to="/contact" className={styles.primaryButton}>
                Request a Quote
                <ArrowRight size={17} />
              </Link>

              <Link to="/services" className={styles.secondaryButton}>
                Explore Our Services
              </Link>
            </div>

            <div className={styles.heroNote}>
              <span />
              BUSINESS TECHNOLOGY SOURCING
            </div>
          </div>

          <div className={styles.heroDecoration} aria-hidden="true">
            <div className={styles.decorationFrame}>
              <Package size={88} strokeWidth={0.8} />
            </div>
            <span className={styles.decorationLabel}>HARDWARE</span>
            <span className={styles.decorationLine} />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories} id="categories">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                WHAT WE SOURCE
              </span>

              <h2>Hardware categories</h2>
            </div>

            <p>
              Explore our hardware range. Select a category to discover
              equipment and solutions available for your business.
            </p>
          </div>

          <div className={styles.categoryGrid}>
            {categories.map((category) => (
              <Link
                to={`/hardware/${category.slug}`}
                className={styles.categoryCard}
                key={category.slug}
              >
                <div className={styles.cardTop}>

                  <ArrowRight
                    size={19}
                    className={styles.cardArrow}
                  />
                </div>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <span className={styles.cardBottom}>
                  EXPLORE CATEGORY
                </span>
              </Link>
            ))}
          </div>

          {/* Quote CTA */}
          <div className={styles.quoteSection}>
            <div className={styles.quoteContent}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                NEED EQUIPMENT?
              </span>

              <h2>
                Let's find the right
                <br />
                <span>hardware for your business.</span>
              </h2>

              <p>
                Tell us what equipment you need, share your product list
                or project requirements, and our team will help you
                find the right sourcing solution.
              </p>
            </div>

            <div className={styles.quoteActions}>
              <Link to="/contact" className={styles.quoteButton}>
                Request a Quote
                <ArrowRight size={17} />
              </Link>

              <Link to="/services" className={styles.phoneButton}>
                Our Services
                <Phone size={17} />
              </Link>
            </div>

            <span className={styles.quoteDecoration}>
              BIT / HARDWARE
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
