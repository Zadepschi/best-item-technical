
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cpu,
  HardDrive,
  MemoryStick,
  Package,
  Server,
  ShieldCheck,
} from 'lucide-react';

import { serverProducts } from '../../data/servers';
import styles from './ServerDetailsPage.module.scss';

export function ServerDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const server = serverProducts.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);

  if (!server) {
    return <Navigate to="/hardware/servers" replace />;
  }

  const specifications = [
    {
      label: 'Form Factor',
      value: server.specifications.formFactor,
    },
    {
      label: 'Processor',
      value: server.specifications.processor,
    },
    {
      label: 'Processor Type',
      value: server.specifications.processorType,
    },
    {
      label: 'Processor Speed',
      value: server.specifications.processorSpeed,
    },
    {
      label: 'Memory (RAM)',
      value: server.specifications.memory,
    },
    {
      label: 'Storage Protocol',
      value: server.specifications.storageProtocol,
    },
    {
      label: 'Operating System',
      value: server.specifications.operatingSystem,
    },
    {
      label: 'Rack Units',
      value: server.specifications.rackUnits,
    },
  ];

  const details = [
    {
      label: 'Brand',
      value: server.brand,
    },
    {
      label: 'Model Number',
      value: server.model,
    },
    {
      label: 'Product Name',
      value: server.name,
    },
    {
      label: 'Color',
      value: server.specifications.color,
    },
    {
      label: 'Processor Brand',
      value: server.specifications.processorBrand,
    },
    {
      label: 'Largest Available SSD',
      value: server.details.largestAvailableSSD,
    },
    {
      label: 'Optical Drive',
      value: server.details.opticalDrive,
    },
    {
      label: 'Dimensions',
      value: `${server.details.dimensions.height} × ${server.details.dimensions.width} × ${server.details.dimensions.length}`,
    },
    {
      label: 'Weight',
      value: server.details.dimensions.weight,
    },
    {
      label: 'UPC',
      value: server.details.upc,
    },
    {
      label: 'BSIN',
      value: server.details.bsin,
    },
    {
      label: 'SKU',
      value: server.details.sku,
    },
  ];

  const warranty = server.details.warranty;

  return (
    <main className={styles.detailsPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <Link to="/hardware/servers">Servers</Link>
          <span>/</span>
          <span>{server.brand}</span>
        </div>
      </div>

      {/* Product Overview */}
      <section className={styles.productSection}>
        <div className={styles.container}>
          <Link
            to="/hardware/servers"
            className={styles.backLink}
          >
            <ArrowLeft size={16} />
            Back to Servers
          </Link>

          <div className={styles.productLayout}>
            {/* Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <img
                  src={server.images[activeImage]}
                  alt={`${server.name} - image ${activeImage + 1}`}
                />
              </div>

              {server.images.length > 1 && (
                <div className={styles.thumbnails}>
                  {server.images.map((image, index) => (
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
                {server.brand}
              </span>

              <h1>{server.name}</h1>

              <p className={styles.model}>
                Model: {server.model}
              </p>

              <p className={styles.description}>
                {server.description}
              </p>

              {/* Highlights */}
              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <Server size={20} />
                  <div>
                    <span>Form Factor</span>
                    <strong>
                      {server.specifications.formFactor}
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Cpu size={20} />
                  <div>
                    <span>Processor</span>
                    <strong>
                      {server.specifications.processor}
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <MemoryStick size={20} />
                  <div>
                    <span>Memory</span>
                    <strong>
                      {server.specifications.memory}
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <HardDrive size={20} />
                  <div>
                    <span>Storage Protocol</span>
                    <strong>
                      {server.specifications.storageProtocol}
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
                    Parts: {warranty.parts} / Labor: {warranty.labor}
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
                <strong>{specification.value || '—'}</strong>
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
                <strong>{detail.value || '—'}</strong>
              </div>
            ))}

            <div className={styles.specTableHeading}>
              Processor Information
            </div>

            <div className={styles.specRow}>
              <span>Processor</span>
              <strong>{server.specifications.processor}</strong>
            </div>

            <div className={styles.specRow}>
              <span>Processor Brand</span>
              <strong>{server.specifications.processorBrand || '—'}</strong>
            </div>

            <div className={styles.specRow}>
              <span>Processor Type</span>
              <strong>{server.specifications.processorType || '—'}</strong>
            </div>

            <div className={styles.specRow}>
              <span>Processor Speed</span>
              <strong>{server.specifications.processorSpeed || '—'}</strong>
            </div>

            <div className={styles.specTableHeading}>
              Storage & Memory
            </div>

            <div className={styles.specRow}>
              <span>Memory</span>
              <strong>{server.specifications.memory}</strong>
            </div>

            <div className={styles.specRow}>
              <span>Storage Protocol</span>
              <strong>{server.specifications.storageProtocol}</strong>
            </div>

            <div className={styles.specRow}>
              <span>Largest Available SSD</span>
              <strong>{server.details.largestAvailableSSD || '—'}</strong>
            </div>

            <div className={styles.specTableHeading}>
              Warranty & Support
            </div>

            <div className={styles.specRow}>
              <span>Warranty - Parts</span>
              <strong>{warranty.parts}</strong>
            </div>

            <div className={styles.specRow}>
              <span>Warranty - Labor</span>
              <strong>{warranty.labor}</strong>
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
              <h2>Interested in this server?</h2>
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
