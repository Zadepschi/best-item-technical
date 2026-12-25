
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  HardDrive,
  Gauge,
  ShieldCheck,
  Database,
  Monitor,
} from 'lucide-react';

import { storageProducts } from '@/data/storage';
import styles from './StorageDetailsPage.module.scss';

export function StorageDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const product = storageProducts.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedCapacity, setSelectedCapacity] = useState('1TB');

  if (!product) {
    return (
      <main className={styles.detailsPage}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h1>Product not found</h1>
            <p>The storage product you are looking for is unavailable.</p>
            <Link to="/hardware/storage-hard-drives">
              <ArrowLeft size={16} />
              Back to Storage & Hard Drives
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const selectedVariant =
    product.variants.find(
      (variant) => variant.capacity === selectedCapacity,
    ) ?? product.variants[0];

  const keySpecs = [
    {
      label: 'Storage Capacity',
      value: selectedVariant.capacity,
      icon: Database,
    },
    {
      label: 'Drive Type',
      value: product.specifications.driveType,
      icon: HardDrive,
    },
    {
      label: 'Maximum Read Speed',
      value: `${selectedVariant.maxReadSpeed} MB/s`,
      icon: Gauge,
    },
    {
      label: 'Maximum Write Speed',
      value: `${selectedVariant.maxWriteSpeed} MB/s`,
      icon: ArrowRight,
    },
  ];

  const technicalSpecs = [
    {
      title: 'General',
      rows: [
        ['Brand', product.brand],
        ['Model', product.model],
        ['Model Number', selectedVariant.modelNumber],
        ['Product Name', product.name],
      ],
    },
    {
      title: 'Capacity & Performance',
      rows: [
        ['Storage Capacity', selectedVariant.capacity],
        ['Storage Capacity (GB)', `${selectedVariant.storageCapacity} GB`],
        ['Storage Drive Type', product.specifications.driveType],
        ['Maximum Read Speed', `${selectedVariant.maxReadSpeed} MB/s`],
        ['Maximum Write Speed', `${selectedVariant.maxWriteSpeed} MB/s`],
      ],
    },
    {
      title: 'Compatibility',
      rows: [
        ['Internal or External', product.specifications.internalOrExternal],
        [
          'Product Compatibility',
          product.specifications.compatibility.join(', '),
        ],
        ['Form Factor', product.specifications.formFactor],
        ['Interface', product.specifications.interface],
      ],
    },
    {
      title: 'Features',
      rows: [['Usage', product.specifications.usage]],
    },
    {
      title: 'Dimensions',
      rows: [
        ['Height', product.details.height],
        ['Width', product.details.width],
        ['Weight', product.details.weight],
      ],
    },
    {
      title: 'Warranty',
      rows: [
        ['Warranty - Parts', product.details.warrantyParts],
        ['Warranty - Labor', product.details.warrantyLabor],
      ],
    },
    {
      title: 'Other',
      rows: [
        ['UPC', selectedVariant.upc],
        ['BSIN', selectedVariant.bsin],
        ['SKU', selectedVariant.sku],
      ],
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
          <Link to="/hardware/storage-hard-drives">
            Storage & Hard Drives
          </Link>
          <span>/</span>
          <span>{product.model}</span>
        </div>
      </div>

      {/* Product */}
      <section className={styles.productSection}>
        <div className={styles.container}>
          <Link
            to="/hardware/storage-hard-drives"
            className={styles.backLink}
          >
            <ArrowLeft size={16} />
            Back to Storage & Hard Drives
          </Link>

          <div className={styles.productLayout}>
            {/* Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <img
                  src={product.images[activeImage]}
                  alt={`${product.name} - image ${activeImage + 1}`}
                />
              </div>

              <div className={styles.thumbnails}>
                {product.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={
                      activeImage === index
                        ? styles.activeThumbnail
                        : styles.thumbnail
                    }
                    onClick={() => setActiveImage(index)}
                    aria-label={`View product image ${index + 1}`}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className={styles.productInfo}>
              <span className={styles.brand}>{product.brand}</span>

              <h1>{product.name}</h1>

              <p className={styles.model}>
                Model: {selectedVariant.modelNumber}
              </p>

              <p className={styles.description}>{product.description}</p>

              {/* Capacity selector */}
              <div className={styles.variantSection}>
                <span className={styles.variantLabel}>
                  Storage Capacity
                </span>

                <div className={styles.variantOptions}>
                  {product.variants.map((variant) => {
                    const isActive =
                      selectedVariant.capacity === variant.capacity;

                    return (
                      <button
                        key={variant.capacity}
                        type="button"
                        className={
                          isActive
                            ? styles.activeVariant
                            : styles.variantOption
                        }
                        onClick={() =>
                          setSelectedCapacity(variant.capacity)
                        }
                        aria-pressed={isActive}
                      >
                        {variant.capacity}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Highlights */}
              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <Gauge size={20} />
                  <div>
                    <span>Maximum Read Speed</span>
                    <strong>
                      {selectedVariant.maxReadSpeed} MB/s
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <HardDrive size={20} />
                  <div>
                    <span>Maximum Write Speed</span>
                    <strong>
                      {selectedVariant.maxWriteSpeed} MB/s
                    </strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Database size={20} />
                  <div>
                    <span>Form Factor</span>
                    <strong>{product.specifications.formFactor}</strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Monitor size={20} />
                  <div>
                    <span>Interface</span>
                    <strong>{product.specifications.interface}</strong>
                  </div>
                </div>
              </div>

              <div className={styles.availability}>
                <CheckCircle2 size={17} />
                <span>Available for business inquiries</span>
              </div>

              <Link to="/contact" className={styles.quoteButton}>
                Request a Quote
                <ArrowUpRight size={17} />
              </Link>

              <div className={styles.supportNote}>
                <ShieldCheck size={22} />
                <div>
                  <strong>Manufacturer Warranty</strong>
                  <span>
                    {product.details.warrantyParts} parts /{' '}
                    {product.details.warrantyLabor} labor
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
            <span className={styles.eyebrow}>PRODUCT OVERVIEW</span>
            <h2>Key Specifications</h2>
            <p>
              Main technical characteristics of the selected storage
              configuration.
            </p>
          </div>

          <div className={styles.keySpecsGrid}>
            {keySpecs.map((spec) => {
              const Icon = spec.icon;

              return (
                <div className={styles.keySpec} key={spec.label}>
                  <Icon size={21} />
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className={styles.technicalSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>PRODUCT DETAILS</span>
            <h2>Technical Specifications</h2>
            <p>
              Complete product information for the selected capacity.
            </p>
          </div>

          <div className={styles.technicalGroups}>
            {technicalSpecs.map((group) => (
              <div className={styles.specTable} key={group.title}>
                <div className={styles.specTableHeading}>
                  {group.title}
                </div>

                {group.rows.map(([label, value]) => (
                 <div
  className={styles.specRow}
  key={Array.isArray(label) ? label.join('-') : label}
>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <div className={styles.quoteContent}>
            <HardDrive size={30} />
            <div>
              <h2>Looking for the right storage solution?</h2>
              <p>
                Contact our team for product availability, pricing and
                business purchasing options.
              </p>
            </div>
          </div>

          <Link to="/contact" className={styles.quoteButton}>
            Talk to our team
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
