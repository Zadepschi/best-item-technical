
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Printer,
  Gauge,
  ShieldCheck,
  ScanLine,
  Wifi,
  FileText,
} from 'lucide-react';

import { printerProducts } from '@/data/printers';
import styles from './PrinterDetailsPage.module.scss';

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === '') {
    return 'Not specified';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  if (Array.isArray(value)) {
    return value.map((item) => formatValue(item)).join(', ');
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([key, item]) => `${key}: ${formatValue(item)}`)
      .join(' / ');
  }

  return String(value);
}

export function PrinterDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const product = printerProducts.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <main className={styles.detailsPage}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h1>Product not found</h1>
            <p>The printer you are looking for is unavailable.</p>
            <Link to="/hardware/printers-supplies">
              <ArrowLeft size={16} />
              Back to Printers & Supplies
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const specifications = product.specifications;
  const details = product.details;

  const keySpecs = [
    {
      label: 'Printer Technology',
      value: specifications.printTechnology,
      icon: Printer,
    },
    {
      label: 'Print Speed (Mono)',
      value: specifications.isoMonoPrintSpeed,
      icon: Gauge,
    },
    {
      label: 'Print Speed (Color)',
      value: specifications.isoColorPrintSpeed,
      icon: FileText,
    },
    {
      label: 'Scanner Type',
      value: specifications.scannerType,
      icon: ScanLine,
    },
  ];

  const technicalSpecs = [
    {
      title: 'General',
      rows: [
        ['Brand', product.brand],
        ['Model', product.model],
        ['Product Name', product.name],
        ['Printer Type', specifications.printerType],
        ['Print Technology', specifications.printTechnology],
        ['Color', specifications.color],
      ],
    },
    {
      title: 'Printing',
      rows: [
        ['ISO Color Print Speed', specifications.isoColorPrintSpeed],
        ['ISO Mono Print Speed', specifications.isoMonoPrintSpeed],
        ['Print Resolution', specifications.printResolution],
        ['Duplex Printing', specifications.duplexPrinting],
        ['Photo Printing', specifications.photoPrinting],
        ['Tray Capacity', specifications.trayCapacity],
        ['Duty Cycle', specifications.dutyCycle],
        ['First Page Out Time', details.firstPageOutTime],
        ['Maximum Copies', details.maximumCopies],
      ],
    },
    {
      title: 'Scanning & Display',
      rows: [
        ['Scanner Type', specifications.scannerType],
        ['Scanner Resolution', specifications.scannerResolution],
        ['Display Screen', details.displayScreen],
        ['Display Screen Size', details.displayScreenSize],
        ['Automatic Document Feeder', details.automaticDocumentFeeder],
        ['Fax', details.fax],
      ],
    },
    {
      title: 'Connectivity',
      rows: [
        ['Networking', specifications.networking],
        ['Wired Connectivity', details.wiredConnectivity],
        ['Wireless Connectivity', details.wirelessConnectivity],
        ['Compatible Operating Systems', details.compatibleOperatingSystems],
        ['Memory Card Slot', details.memoryCardSlot],
      ],
    },
    {
      title: 'Paper Handling & Media',
      rows: [
        ['Paper Feeder', details.paperFeeder],
        ['Paper Handling', details.paperHandling],
        ['Supported Paper Sizes', details.supportedPaperSizes],
        ['Compatible Media Types', details.compatibleMediaTypes],
        ['Minimum Document Length', details.minimumDocumentLength],
        ['Maximum Document Width', details.maximumDocumentWidth],
        ['Media Weight', details.mediaWeight],
        ['Wide Format Printing', details.wideFormatPrinting],
        ['Wide Format Scanning', details.wideFormatScanning],
      ],
    },
    {
      title: 'Ink & Cartridges',
      rows: [
        ['Compatible Cartridges', details.compatibleCartridges],
        ['Ink Cartridges Required', details.inkCartridgesRequired],
        ['Ink Cartridges Included', details.inkCartridgesIncluded],
        ['Ink Subscription', details.inkSubscription],
      ],
    },
    {
      title: 'Dimensions & Warranty',
      rows: [
        ['Height', details.dimensions.height],
        ['Width', details.dimensions.width],
        ['Depth', details.dimensions.depth],
        ['Weight', details.dimensions.weight],
        ['Warranty - Parts', details.warranty.parts],
        ['Warranty - Labor', details.warranty.labor],
      ],
    },
    {
      title: 'Environmental & Other',
      rows: [
        ['Energy Star', details.energyStar],
        ['EPEAT Level', details.epeatLevel],
        ['UPC', details.upc],
        ['BSIN', details.bsin],
        ['SKU', details.sku],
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
          <Link to="/hardware/printers-supplies">
            Printers & Supplies
          </Link>
          <span>/</span>
          <span>{product.model}</span>
        </div>
      </div>

      {/* Product */}
      <section className={styles.productSection}>
        <div className={styles.container}>
          <Link
            to="/hardware/printers-supplies"
            className={styles.backLink}
          >
            <ArrowLeft size={16} />
            Back to Printers & Supplies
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
                Model: {product.model}
              </p>

              <p className={styles.description}>
                {product.description}
              </p>

              {/* Highlights */}
              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <Gauge size={20} />
                  <div>
                    <span>Mono Print Speed</span>
                    <strong>{specifications.isoMonoPrintSpeed}</strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Printer size={20} />
                  <div>
                    <span>Color Print Speed</span>
                    <strong>{specifications.isoColorPrintSpeed}</strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <ScanLine size={20} />
                  <div>
                    <span>Scanner</span>
                    <strong>{specifications.scannerType}</strong>
                  </div>
                </div>

                <div className={styles.highlight}>
                  <Wifi size={20} />
                  <div>
                    <span>Connectivity</span>
                    <strong>
                      {[
                        ...details.wiredConnectivity,
                        ...details.wirelessConnectivity,
                      ].join(', ')}
                    </strong>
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
                    {details.warranty.parts} parts /{' '}
                    {details.warranty.labor} labor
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
              Main technical characteristics of this printer.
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
              Complete product information and technical details.
            </p>
          </div>

          <div className={styles.technicalGroups}>
            {technicalSpecs.map((group) => (
              <div className={styles.specTable} key={group.title}>
                <div className={styles.specTableHeading}>
                  {group.title}
                </div>

              {group.rows.map(([label, value], index) => (
  <div
    className={styles.specRow}
    key={`${group.title}-${index}`}
  >
    <span>{formatValue(label)}</span>
    <strong>{formatValue(value)}</strong>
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
            <Printer size={30} />
            <div>
              <h2>Looking for the right printing solution?</h2>
              <p>
                Contact our team for product availability, pricing and
                business purchasing options.
              </p>
            </div>
          </div>

          <Link to="/contact" className={styles.quoteButton}>
            Talk to our team
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
