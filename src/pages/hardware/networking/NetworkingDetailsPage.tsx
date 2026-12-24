import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Wifi,
  Radio,
  ShieldCheck,
  Cable,
  Router,
  Globe,
  CheckCircle2,
  Package,
} from 'lucide-react';

import { networkingProducts } from '../../../data/networking';
import styles from './NetworkingDetailsPage.module.scss';

const NetworkingDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const product = networkingProducts.find((item) => item.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return <Navigate to="/hardware/networking" replace />;
  }

  const specs = [
    {
      icon: <Wifi size={19} />,
      label: 'Wi-Fi Standard',
      value: product.specifications.wifiStandard,
    },
    {
      icon: <Radio size={19} />,
      label: 'Wi-Fi Speed',
      value: product.specifications.wifiSpeed,
    },
    {
      icon: <Globe size={19} />,
      label: 'Frequency Bands',
      value: product.specifications.frequencyBands.join(', '),
    },
    {
      icon: <Router size={19} />,
      label: 'Wi-Fi Range',
      value: product.specifications.wifiRange,
    },
    {
      icon: <Package size={19} />,
      label: 'Mesh System',
      value: product.specifications.meshSystem,
    },
    {
      icon: <Cable size={19} />,
      label: 'Ethernet Standard',
      value: product.specifications.ethernetStandard,
    },
  ];

  const technicalDetails = [
    { label: 'Color', value: product.details.color },
    { label: 'Firewall Type', value: product.details.firewallType },
    { label: 'Quality of Service (QoS)', value: product.details.qos },
    {
      label: 'Beamforming',
      value: product.details.beamforming ? 'Yes' : 'No',
    },
    {
      label: 'MU-MIMO',
      value: product.details.muMimo ? 'Yes' : 'No',
    },
    {
      label: 'Integrated Modem',
      value: product.details.modem ? 'Yes' : 'No',
    },
    { label: 'WAN Ports', value: product.details.wanPorts },
    { label: 'LAN Ports', value: product.details.lanPorts },
    { label: 'Port Type', value: product.details.portType },
    {
      label: 'Dimensions',
      value: `Height: ${product.details.dimensions.height}; Length: ${product.details.dimensions.length}; Width: ${product.details.dimensions.width}`,
    },
    { label: 'Weight', value: product.details.dimensions.weight },
    { label: 'Warranty - Parts', value: product.details.warranty.parts },
    { label: 'Warranty - Labor', value: product.details.warranty.labor },
    { label: 'UPC', value: product.details.upc },
    { label: 'SKU', value: product.details.sku },
  ];

  return (
    <main className={styles.detailsPage}>
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <Link to="/hardware/networking">Networking</Link>
          <span>/</span>
          <span>{product.model}</span>
        </div>
      </div>

      <section className={styles.productSection}>
        <div className={styles.container}>
          <Link to="/hardware/networking" className={styles.backLink}>
            <ArrowLeft size={16} />
            Back to Networking
          </Link>

          <div className={styles.productLayout}>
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
                    type="button"
                    key={image}
                    className={`${styles.thumbnail} ${
                      activeImage === index ? styles.activeThumbnail : ''
                    }`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show product image ${index + 1}`}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.productInfo}>
              <span className={styles.brand}>{product.brand}</span>
              <span className={styles.model}>{product.model}</span>

              <h1>{product.name}</h1>

              <p className={styles.description}>{product.description}</p>

              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <Wifi size={19} />
                  <div>
                    <strong>{product.specifications.wifiStandard}</strong>
                    <span>Wireless Standard</span>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Radio size={19} />
                  <div>
                    <strong>{product.specifications.wifiSpeed}</strong>
                    <span>Wireless Speed</span>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Globe size={19} />
                  <div>
                    <strong>{product.specifications.wifiRange}</strong>
                    <span>Coverage Area</span>
                  </div>
                </div>
              </div>

              <div className={styles.availability}>
                <CheckCircle2 size={17} />
                <span>Available for business sourcing</span>
              </div>

              <Link to="/contact" className={styles.quoteButton}>
                Request a Quote
                <ArrowRight size={17} />
              </Link>

              <p className={styles.supportNote}>
                Contact our team for product availability, pricing, and
                sourcing assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.keySpecsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>PRODUCT OVERVIEW</span>
            <h2>Key Specifications</h2>
          </div>

          <div className={styles.keySpecsGrid}>
            {specs.map((spec) => (
              <div className={styles.keySpec} key={spec.label}>
                <div className={styles.keySpecIcon}>{spec.icon}</div>
                <div>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.technicalSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>TECHNICAL INFORMATION</span>
            <h2>Product Details</h2>
          </div>

          <div className={styles.detailsColumns}>
            <div className={styles.detailGroup}>
              <h3>General & Connectivity</h3>

              <div className={styles.specTable}>
                <div className={styles.specRow}>
                  <span>Connected Devices</span>
                  <strong>{product.specifications.connectedDevices}</strong>
                </div>
                <div className={styles.specRow}>
                  <span>Satellites Included</span>
                  <strong>{product.specifications.satellitesIncluded}</strong>
                </div>
                <div className={styles.specRow}>
                  <span>Wired Backhaul</span>
                  <strong>{product.specifications.wiredBackhaul}</strong>
                </div>
                <div className={styles.specRow}>
                  <span>Compatibility</span>
                  <strong>
                    {product.specifications.compatibility.join(', ')}
                  </strong>
                </div>
              </div>
            </div>

            <div className={styles.detailGroup}>
              <h3>Security Features</h3>

              <div className={styles.securityList}>
                {product.specifications.security.map((feature) => (
                  <div key={feature}>
                    <ShieldCheck size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.detailGroup}>
            <h3>Additional Technical Details</h3>

            <div className={styles.specTable}>
              {technicalDetails.map((detail) => (
                <div className={styles.specRow} key={detail.label}>
                  <span>{detail.label}</span>
                  <strong>{detail.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.quoteSection}>
        <div className={styles.container}>
          <div className={styles.quoteContent}>
            <span className={styles.eyebrow}>NEED NETWORKING EQUIPMENT?</span>
            <h2>Let's find the right solution for your business.</h2>
            <p>
              Contact our team to discuss your networking requirements and
              request a product quote.
            </p>
          </div>

          <Link to="/contact" className={styles.quoteButton}>
            Contact Our Team
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default NetworkingDetailsPage;