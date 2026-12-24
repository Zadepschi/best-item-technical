
import { ArrowUpRight, Cpu, Code2, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

import styles from './HomePage.module.scss';

export function HomePage() {
  return (
    <main className={styles.homePage}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.label}>
              <span className={styles.labelLine} />
              BEST ITEM TECHNICAL
            </span>

            <h1>
              Technology
              <br />
              <span>for business.</span>
            </h1>

            <p className={styles.description}>
              Professional IT hardware, software and technology
              solutions for modern businesses. We help you find
              the right equipment and build reliable technology
              infrastructure.
            </p>

            <div className={styles.heroActions}>
              <Link to="/catalog" className={styles.catalogButton}>
                <Cpu size={18} />
                <span>Explore Our Products</span>
                <ArrowUpRight size={18} />
              </Link>

              <Link to="/contact" className={styles.contactButton}>
                <span>Contact Us</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className={styles.heroNote}>
              <span className={styles.noteDot} />
              <span>BUSINESS TECHNOLOGY SOURCING</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualGlow} />

            <div className={styles.visualImage}>
              <img
                src="/images/home/homaPhoto.png"
                alt="Professional IT equipment and business technology solutions"
              />
            </div>

            <div className={styles.visualCorner} />

            <div className={styles.visualOverlay}>
              <span>BIT / SYSTEM</span>
              <span>TECHNOLOGY SOLUTIONS</span>
            </div>
          </div>
        </div>

        <div className={styles.heroDecoration} />
      </section>

      <section className={styles.categories}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionLabel}>
                <span className={styles.labelLine} />
                WHAT WE OFFER
              </span>

              <h2>
                Technology for
                <span> every business.</span>
              </h2>
            </div>

            <p>
              From essential equipment to complete technology
              solutions, explore the services and products
              that help businesses move forward.
            </p>
          </div>

          <div className={styles.categoryGrid}>
            <Link to="/hardware" className={styles.categoryCard}>
              <div className={styles.categoryTop}>
                <span>01 / EQUIPMENT</span>
                <ArrowUpRight size={21} />
              </div>

              <div className={styles.categoryIcon}>
                <Cpu size={30} strokeWidth={1.5} />
              </div>

              <div className={styles.categoryInfo}>
                <h3>Hardware</h3>
                <p>
                  Computers, monitors, networking equipment
                  and business technology.
                </p>
              </div>
            </Link>

            <Link to="/software" className={styles.categoryCard}>
              <div className={styles.categoryTop}>
                <span>02 / SOFTWARE</span>
                <ArrowUpRight size={21} />
              </div>

              <div className={styles.categoryIcon}>
                <Code2 size={30} strokeWidth={1.5} />
              </div>

              <div className={styles.categoryInfo}>
                <h3>Software</h3>
                <p>
                  Software products and digital tools
                  for modern workplaces.
                </p>
              </div>
            </Link>

            <Link to="/solutions" className={styles.categoryCard}>
              <div className={styles.categoryTop}>
                <span>03 / INTEGRATION</span>
                <ArrowUpRight size={21} />
              </div>

              <div className={styles.categoryIcon}>
                <Layers size={30} strokeWidth={1.5} />
              </div>

              <div className={styles.categoryInfo}>
                <h3>Solutions</h3>
                <p>
                  Integrated technology solutions
                  designed around your business needs.
                </p>
              </div>
            </Link>
          </div>

          <div className={styles.catalogBanner}>
            <div>
              <span>DISCOVER OUR CATALOG</span>
              <h2>Find the right technology for your business.</h2>
            </div>

            <Link to="/catalog" className={styles.bannerButton}>
              Browse All Products
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
