import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Package,
  ShieldCheck,
} from 'lucide-react';

import { accessories } from '@/data/accessories';
import styles from './AccessoriesDetailsPage.module.scss';

export default function AccessoriesDetailsPage() {
  const { id } = useParams();

  const accessory = accessories.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);

  if (!accessory) {
    return (
      <main className={styles.notFound}>
        <div className={styles.container}>
          <Package size={48} />
          <h1>Product not found</h1>
          <p>The accessory you are looking for is not available.</p>
          <Link to="/hardware/computer-accessories">
            Back to Accessories
            <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  const images = accessory.images;

  return (
    <main className={styles.detailsPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/hardware">Hardware</Link>
          <ChevronRight size={14} />
          <Link to="/hardware/computer-accessories">
            Computer Accessories
          </Link>
          <ChevronRight size={14} />
          <span>{accessory.name}</span>
        </div>
      </div>

      <section className={styles.productSection}>
        <div className={styles.container}>
          {/* Product Overview */}
          <div className={styles.productOverview}>
            {/* Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <img
                  src={images[activeImage]}
                  alt={accessory.name}
                />
              </div>

              {images.length > 1 && (
                <div className={styles.thumbnails}>
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={
                        activeImage === index
                          ? styles.activeThumbnail
                          : ''
                      }
                      onClick={() => setActiveImage(index)}
                      aria-label={`View product image ${index + 1}`}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className={styles.productInfo}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                COMPUTER ACCESSORIES
              </span>

              <span className={styles.brand}>
                {accessory.brand}
              </span>

              <h1>{accessory.name}</h1>

              <p className={styles.model}>
                Model: {accessory.model}
              </p>

              <p className={styles.description}>
                {accessory.description}
              </p>

              {/* Highlights */}
              <div className={styles.highlights}>
                {Object.entries(accessory.specifications).map(
                  ([key, value]) => (
                    <div className={styles.highlight} key={key}>
                      <span className={styles.checkIcon}>
                        <Check size={15} />
                      </span>

                      <div>
                        <span>{formatLabel(key)}</span>
                        <strong>{value}</strong>
                      </div>
                    </div>
                  ),
                )}
              </div>

              {/* Availability */}
              <div className={styles.availability}>
                <span className={styles.availabilityDot} />
                Available upon request
              </div>

              {/* Actions */}
              <div className={styles.actions}>
                <Link
                  to="/contact"
                  className={styles.primaryButton}
                >
                  Request a Quote
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/hardware/computer-accessories"
                  className={styles.secondaryButton}
                >
                  Back to Accessories
                </Link>
              </div>

              <div className={styles.supportNote}>
                <ShieldCheck size={20} />
                <p>
                  Contact our team for product availability,
                  pricing, and sourcing assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <section className={styles.specifications}>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                PRODUCT INFORMATION
              </span>

              <h2>Technical specifications</h2>

              <p>
                Detailed product information and technical
                characteristics.
              </p>
            </div>

            <div className={styles.specGrid}>
              {Object.entries(accessory.specifications).map(
                ([key, value]) => (
                  <div className={styles.specCard} key={key}>
                    <span>{formatLabel(key)}</span>
                    <strong>{value}</strong>
                  </div>
                ),
              )}
            </div>

            <div className={styles.detailsTable}>
              <h3>Product details</h3>

              <div className={styles.table}>
                {Object.entries(accessory.details).map(
                  ([key, value]) => (
                    <div className={styles.tableRow} key={key}>
                      <span>{formatLabel(key)}</span>
                      <strong>{value}</strong>
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>

          {/* Quote CTA */}
          <section className={styles.quoteSection}>
            <div className={styles.quoteContent}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                NEED THIS PRODUCT?
              </span>

              <h2>
                Let's find the right
                <br />
                <span>equipment for your business.</span>
              </h2>

              <p>
                Contact our team to request pricing, check
                availability, or discuss your sourcing requirements.
              </p>
            </div>

            <Link
              to="/contact"
              className={styles.quoteButton}
            >
              Request a Quote
              <ArrowRight size={17} />
            </Link>

            <span className={styles.quoteDecoration}>
              BIT / ACCESSORIES
            </span>
          </section>
        </div>
      </section>
    </main>
  );
}

function formatLabel(value: string) {
  return value
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (letter) => letter.toUpperCase())
    .trim();
}