
import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Monitor,
  Maximize2,
  Gauge,
  Zap,
  Eye,
  Cable,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

import { monitors } from '../../../data/monitors';
import styles from './MonitorDetailsPage.module.scss';

const MonitorDetailsPage = () => {
  const { id } = useParams<{ id: string }>();

  const monitor = monitors.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);

  if (!monitor) {
    return <Navigate to="/hardware/monitors" replace />;
  }

  const specs = [
    {
      label: 'Screen Size',
      value: monitor.specifications.screenSize,
      icon: Monitor,
    },
    {
      label: 'Resolution',
      value: monitor.specifications.resolution,
      icon: Maximize2,
    },
    {
      label: 'Refresh Rate',
      value: monitor.specifications.refreshRate,
      icon: Gauge,
    },
    {
      label: 'Panel Type',
      value: monitor.specifications.panelType,
      icon: Eye,
    },
    {
      label: 'Response Time',
      value: monitor.specifications.responseTime,
      icon: Zap,
    },
    {
      label: 'HDR Support',
      value: monitor.specifications.hdr,
      icon: CheckCircle2,
    },
    {
      label: 'Brightness',
      value: monitor.specifications.brightness,
      icon: Eye,
    },
    {
      label: 'Aspect Ratio',
      value: monitor.specifications.aspectRatio,
      icon: Monitor,
    },
  ];

const technicalDetails = [
  { label: 'Color', value: monitor.details.color },
  { label: 'Display Type', value: monitor.details.displayType },
  { label: 'Display Contour', value: monitor.details.displayContour },
  { label: 'Viewing Angle', value: monitor.details.viewingAngle },
  {
    label: 'Connectivity',
    value: monitor.details.connectivity.join(', '),
  },
  {
    label: 'Ports',
    value: monitor.details.ports.join(', '),
  },
  {
    label: 'Synchronization',
    value: monitor.details.synchronization,
  },
  {
    label: 'Wall Mountable',
    value: monitor.details.wallMountable ? 'Yes' : 'No',
  },
  { label: 'VESA Mount', value: monitor.details.vesa },
  { label: 'Stand Type', value: monitor.details.standType },
  {
    label: 'Stand Ergonomics',
    value: monitor.details.standErgonomics.join(', '),
  },
  {
    label: 'Built-in Webcam',
    value: monitor.details.webcam ? 'Yes' : 'No',
  },
  {
    label: 'Integrated Speakers',
    value: monitor.details.speakers ? 'Yes' : 'No',
  },
  {
    label: 'Dimensions',
    value: `Width: ${monitor.details.dimensions.width}; Height with stand: ${monitor.details.dimensions.heightWithStand}; Height without stand: ${monitor.details.dimensions.heightWithoutStand}; Depth with stand: ${monitor.details.dimensions.depthWithStand}; Depth without stand: ${monitor.details.dimensions.depthWithoutStand}`,
  },
  {
    label: 'Weight',
    value: monitor.details.dimensions.weight,
  },
  { label: 'Warranty', value: monitor.details.warranty },
];

  return (
    <main className={styles.detailsPage}>
      {/* Breadcrumbs */}
      <section className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <Link to="/hardware/monitors">Monitors</Link>
          <span>/</span>
          <span>{monitor.model}</span>
        </div>
      </section>

      {/* Product Section */}
      <section className={styles.productSection}>
        <div className={styles.container}>
          <Link
            to="/hardware/monitors"
            className={styles.backLink}
          >
            <ArrowLeft size={16} />
            Back to Monitors
          </Link>

          <div className={styles.productLayout}>
            {/* Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <img
                  src={monitor.images[activeImage]}
                  alt={`${monitor.name} - View ${activeImage + 1}`}
                />
              </div>

              <div className={styles.thumbnails}>
                {monitor.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={
                      activeImage === index
                        ? styles.activeThumbnail
                        : styles.thumbnail
                    }
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${monitor.model} view ${index + 1}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div className={styles.productInfo}>
              <span className={styles.brand}>
                {monitor.brand}
              </span>

              <h1>{monitor.name}</h1>

              <p className={styles.model}>
                Model: {monitor.model}
              </p>

              <p className={styles.description}>
                {monitor.description}
              </p>

              {/* Highlights */}
              <div className={styles.highlights}>
                {specs.slice(0, 4).map((spec) => {
                  const Icon = spec.icon;

                  return (
                    <div
                      key={spec.label}
                      className={styles.highlight}
                    >
                      <Icon size={21} />

                      <div>
                        <span>{spec.label}</span>
                        <strong>{spec.value}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={styles.availability}>
                <CheckCircle2 size={17} />
                Available for business inquiries
              </div>

              <Link
                to="/contact"
                className={styles.quoteButton}
              >
                Request a Quote
                <ArrowRight size={17} />
              </Link>

              <div className={styles.supportNote}>
                <ShieldCheck size={25} />

                <div>
                  <strong>Product Support</strong>
                  <span>
                    Manufacturer warranty and technical support.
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
              PRODUCT OVERVIEW
            </span>

            <h2>Key Specifications</h2>

            <p>
              Essential display specifications and performance
              characteristics.
            </p>
          </div>

          <div className={styles.keySpecsGrid}>
            {specs.map((spec) => (
              <div key={spec.label} className={styles.keySpec}>
                <span>{spec.label}</span>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className={styles.technicalSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>
              TECHNICAL INFORMATION
            </span>

            <h2>Technical Specifications</h2>

            <p>
              Detailed product information, connectivity and
              additional features.
            </p>
          </div>

          <div className={styles.specTable}>
            <div className={styles.specTableHeading}>
              Product Details
            </div>

            {technicalDetails.map((detail) => (
              <div key={detail.label} className={styles.specRow}>
                <span>{detail.label}</span>
                <strong>{detail.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <div className={styles.quoteContent}>
            <Cable size={30} />

            <div>
              <h2>Looking for this monitor?</h2>
              <p>
                Contact our team for availability, bulk orders
                and business pricing.
              </p>
            </div>
          </div>

          <Link to="/contact" className={styles.quoteButton}>
            Contact Us
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default MonitorDetailsPage;
