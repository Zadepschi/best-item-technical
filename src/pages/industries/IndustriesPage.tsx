
import { ArrowLeft, Factory } from 'lucide-react';
import { Link } from 'react-router-dom';

import styles from './IndustriesPage.module.scss';

export function IndustriesPage() {
  return (
    <main className={styles.industriesPage}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.icon}>
            <Factory size={30} strokeWidth={1.5} />
          </div>

          <span className={styles.label}>
            BEST ITEM TECHNICAL
          </span>

          <h1>
            Something
            <br />
            <span>is coming.</span>
          </h1>

          <p className={styles.description}>
            We're currently working on this page.
            <br />
            More information will be available soon.
          </p>

          <div className={styles.status}>
            <span />
            PAGE UNDER DEVELOPMENT
          </div>

          <Link to="/" className={styles.backButton}>
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>

        <div className={styles.decoration}>
          <span>INDUSTRIES</span>
          <div className={styles.decorationSquare} />
          <div className={styles.decorationLine} />
        </div>
      </div>
    </main>
  );
}
