
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Package,
  ShieldCheck,
} from 'lucide-react';

import { computers } from '../../../data/computers';
import styles from './ComputerDetailsPage.module.scss';

export function ComputerDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const computer = computers.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);

  if (!computer) {
    return <Navigate to="/hardware/computers" replace />;
  }

  const specifications = [
    {
      label: 'Screen Size',
      value: computer.specifications.screenSize,
    },
    {
      label: 'Processor',
      value: computer.specifications.processor,
    },
    {
      label: 'Memory (RAM)',
      value: computer.specifications.ram,
    },
    {
      label: 'Storage',
      value: computer.specifications.storage,
    },
    {
      label: 'Graphics',
      value: computer.specifications.graphics,
    },
    {
      label: 'Operating System',
      value: computer.specifications.operatingSystem,
    },
    {
      label: 'Screen Resolution',
      value: computer.specifications.resolution,
    },
  ];

  const details = [
    {
      label: 'Brand',
      value: computer.brand,
    },
    {
      label: 'Model Number',
      value: computer.model,
    },
    {
      label: 'Product Name',
      value: computer.name,
    },
    {
      label: 'Color',
      value: computer.details.color,
    },
    {
      label: 'Year of Release',
      value: computer.details.releaseYear,
    },
    {
      label: 'Display Type',
      value: computer.details.displayType,
    },
    {
      label: 'Touch Screen',
      value: computer.details.touchscreen ? 'Yes' : 'No',
    },
    {
      label: 'Graphics',
      value: computer.specifications.graphics,
    },
    {
      label: 'Operating System',
      value: computer.specifications.operatingSystem,
    },
    {
      label: 'Warranty',
      value: computer.details.warranty,
    },
  ];

  return (
    <main className={styles.detailsPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <Link to="/hardware/computers">Computers</Link>
          <span>/</span>
          <span>{computer.brand}</span>
        </div>
      </div>

      {/* Product Overview */}
      <section className={styles.productSection}>
        <div className={styles.container}>
          <Link
            to="/hardware/computers"
            className={styles.backLink}
          >
            <ArrowLeft size={16} />
            Back to Computers
          </Link>

          <div className={styles.productLayout}>
            {/* Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <img
                  src={computer.images[activeImage]}
                  alt={`${computer.name} - image ${activeImage + 1}`}
                />
              </div>

              {computer.images.length > 1 && (
                <div className={styles.thumbnails}>
                  {computer.images.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={
                        activeImage === index
                          ? styles.activeThumbnail
                          : styles.thumbnail
                      }
                      onClick={() => setActiveImage(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={activeImage === index}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className={styles.productInfo}>
              <span className={styles.brand}>
                {computer.brand}
              </span>

              <h1>{computer.name}</h1>

              <p className={styles.model}>
                Model: {computer.model}
              </p>

              <p className={styles.description}>
                {computer.description}
              </p>

              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <Monitor size={20} />
                  <div>
                    <span>Display</span>
                    <strong>
                      {computer.specifications.screenSize}
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Cpu size={20} />
                  <div>
                    <span>Processor</span>
                    <strong>
                      {computer.specifications.processor}
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <MemoryStick size={20} />
                  <div>
                    <span>Memory</span>
                    <strong>
                      {computer.specifications.ram}
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <HardDrive size={20} />
                  <div>
                    <span>Storage</span>
                    <strong>
                      {computer.specifications.storage}
                    </strong>
                  </div>
                </div>
              </div>

              <div className={styles.availability}>
                <Check size={16} />
                <span>Contact us for availability</span>
              </div>

              <Link
                to="/contact"
                className={styles.quoteButton}
              >
                Request a Quote
                <ArrowRight size={17} />
              </Link>

              <div className={styles.supportNote}>
                <ShieldCheck size={19} />
                <div>
                  <strong>Manufacturer Warranty</strong>
                  <span>
                    {computer.details.warranty} warranty
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Specifications */}
      <section className={styles.keySpecsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>
              PRODUCT INFORMATION
            </span>
            <h2>Key Specifications</h2>
          </div>

          <div className={styles.keySpecsGrid}>
            {specifications.map((specification) => (
              <div
                className={styles.keySpec}
                key={specification.label}
              >
                <span>{specification.label}</span>
                <strong>{specification.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className={styles.technicalSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>
              FULL PRODUCT INFORMATION
            </span>
            <h2>Technical Specifications</h2>
            <p>
              Detailed product information and technical features.
            </p>
          </div>

          <div className={styles.specTable}>
            <div className={styles.specTableHeading}>
              General Information
            </div>

            {details.map((detail) => (
              <div className={styles.specRow} key={detail.label}>
                <span>{detail.label}</span>
                <strong>{detail.value}</strong>
              </div>
            ))}

            <div className={styles.specTableHeading}>
              Connectivity
            </div>

            <div className={styles.specRow}>
              <span>Wireless Connectivity</span>
              <strong>
                {computer.details.connectivity.join(', ')}
              </strong>
            </div>

            <div className={styles.specRow}>
              <span>Ports & Connectors</span>
              <strong>
                {computer.details.ports.join(', ')}
              </strong>
            </div>

            <div className={styles.specTableHeading}>
              Warranty & Support
            </div>

            <div className={styles.specRow}>
              <span>Warranty</span>
              <strong>{computer.details.warranty}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <div className={styles.quoteContent}>
            <Package size={30} />
            <div>
              <h2>Interested in this computer?</h2>
              <p>
                Contact our team for pricing, availability
                and purchasing assistance.
              </p>
            </div>
          </div>

          <Link to="/contact" className={styles.quoteButton}>
            Request a Quote
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
