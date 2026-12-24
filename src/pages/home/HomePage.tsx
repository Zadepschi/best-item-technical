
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
    BEST ITEM TECHNICAL
  </span>

  <h1>
    Technology
    <br />
    <span>in progress.</span>
  </h1>

  <p className={styles.description}>
    Our website is currently under development.
    <br />
    More information about Best Item Technical
    will be available soon.
  </p>

  <div className={styles.heroActions}>
    <Link to="/contact" className={styles.contactButton}>
      Contact Us
      <ArrowUpRight size={18} />
    </Link>

    <Link to="/catalog" className={styles.catalogButton}>
      <Cpu size={18} />
      Explore Our Products
      <ArrowUpRight size={18} />
    </Link>
  </div>
</div>

          <div className={styles.heroVisual}>
            <div className={styles.visualFrame}>
              <div className={styles.visualTop}>
                <span>BIT / SYSTEM</span>
              </div>

              <div className={styles.visualCenter}>
                <div className={styles.visualSquare}>
                  <span>BIT</span>
                </div>
              </div>

              <div className={styles.visualBottom}>
                <span>TECHNOLOGY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.categories}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>EXPLORE</span>
            <h2>Our areas</h2>
          </div>

          <div className={styles.categoryGrid}>
            <Link to="/hardware" className={styles.categoryCard}>
              <Cpu size={28} strokeWidth={1.5} />
              <h3>Hardware</h3>
              <ArrowUpRight size={20} />
            </Link>

            <Link to="/software" className={styles.categoryCard}>
              <Code2 size={28} strokeWidth={1.5} />
              <h3>Software</h3>
              <ArrowUpRight size={20} />
            </Link>

            <Link to="/solutions" className={styles.categoryCard}>
              <Layers size={28} strokeWidth={1.5} />
              <h3>Solutions</h3>
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}