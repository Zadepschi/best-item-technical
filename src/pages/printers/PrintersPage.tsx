
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Printer,
  ScanLine,
  Wifi,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { printers } from '../../data/printers';
import styles from './PrintersPage.module.scss';

export function PrintersPage() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [printerType, setPrinterType] = useState('');
  const [technology, setTechnology] = useState('');
  const [connectivity, setConnectivity] = useState('');
  const [duplex, setDuplex] = useState('');
  const [sort, setSort] = useState('featured');

  const brands = [
    ...new Set(printers.map((item) => item.brand)),
  ];

  const printerTypes = [
    ...new Set(
      printers.flatMap((item) => item.specifications.printerType),
    ),
  ];

  const technologies = [
    ...new Set(
      printers.map((item) => item.specifications.printTechnology),
    ),
  ];

  const filteredPrinters = useMemo(() => {
    const result = printers.filter((printer) => {
      const matchesSearch =
        `${printer.brand} ${printer.name} ${printer.model}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesBrand =
        !brand || printer.brand === brand;

      const matchesType =
        !printerType ||
        printer.specifications.printerType.includes(printerType);

      const matchesTechnology =
        !technology ||
        printer.specifications.printTechnology === technology;

      const allConnections = [
        ...printer.details.wiredConnectivity,
        ...printer.details.wirelessConnectivity,
      ];

      const matchesConnectivity =
        !connectivity ||
        allConnections.includes(connectivity);

      const matchesDuplex =
        !duplex ||
        printer.specifications.duplexPrinting.toString() === duplex;

      return (
        matchesSearch &&
        matchesBrand &&
        matchesType &&
        matchesTechnology &&
        matchesConnectivity &&
        matchesDuplex
      );
    });

    if (sort === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [
    search,
    brand,
    printerType,
    technology,
    connectivity,
    duplex,
    sort,
  ]);

  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setPrinterType('');
    setTechnology('');
    setConnectivity('');
    setDuplex('');
    setSort('featured');
  };

  const hasActiveFilters = Boolean(
    search ||
    brand ||
    printerType ||
    technology ||
    connectivity ||
    duplex
  );

  return (
    <main className={styles.printersPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Printers & Supplies</span>
        </div>
      </div>

      {/* Compact Header */}
      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <div>
            <span className={styles.eyebrow}>
              HARDWARE CATALOG
            </span>

            <h1>Printers & Supplies</h1>

            <p>
              Explore laser and inkjet printers, multifunction
              devices, scanners, and printing supplies.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className={styles.catalog}>
        <div className={styles.container}>
          {/* Search and Sorting */}
          <div className={styles.catalogToolbar}>
            <div className={styles.searchBox}>
              <Search size={18} />

              <input
                type="search"
                placeholder="Search printers, brands or models..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className={styles.sortBox}>
              <label htmlFor="printer-sort">Sort by:</label>

              <select
                id="printer-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Filters */}
          <div className={styles.filterSection}>
            <div className={styles.filterHeading}>
              <div>
                <SlidersHorizontal size={18} />
                <h2>Filter by specifications</h2>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className={styles.resetButton}
                >
                  <X size={15} />
                  Clear all filters
                </button>
              )}
            </div>

            <div className={styles.filters}>
              <div className={styles.filterItem}>
                <label htmlFor="printer-brand-filter">
                  Brand
                </label>

                <select
                  id="printer-brand-filter"
                  value={brand}
                  onChange={(event) => setBrand(event.target.value)}
                >
                  <option value="">All Brands</option>
                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="printer-type-filter">
                  Printer Type
                </label>

                <select
                  id="printer-type-filter"
                  value={printerType}
                  onChange={(event) =>
                    setPrinterType(event.target.value)
                  }
                >
                  <option value="">All Types</option>
                  {printerTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="printer-tech-filter">
                  Print Technology
                </label>

                <select
                  id="printer-tech-filter"
                  value={technology}
                  onChange={(event) =>
                    setTechnology(event.target.value)
                  }
                >
                  <option value="">All Technologies</option>
                  {technologies.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="printer-connectivity-filter">
                  Connectivity
                </label>

                <select
                  id="printer-connectivity-filter"
                  value={connectivity}
                  onChange={(event) =>
                    setConnectivity(event.target.value)
                  }
                >
                  <option value="">All Connections</option>
                  <option value="Wi-Fi">Wi-Fi</option>
                  <option value="USB-A">USB-A</option>
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="printer-duplex-filter">
                  Automatic Duplex
                </label>

                <select
                  id="printer-duplex-filter"
                  value={duplex}
                  onChange={(event) => setDuplex(event.target.value)}
                >
                  <option value="">All</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className={styles.resultsHeading}>
            <div>
              <h2>Available Printers</h2>
              <span>
                {filteredPrinters.length} products found
              </span>
            </div>
          </div>

          {filteredPrinters.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredPrinters.map((printer) => (
                <article
                  className={styles.productCard}
                  key={printer.id}
                >
                  <Link
                    to={`/hardware/printers-supplies/${printer.id}`}
                    className={styles.productImage}
                  >
                    <img
                      src={printer.images[0]}
                      alt={printer.name}
                    />
                  </Link>

                  <div className={styles.productContent}>
                    <span className={styles.brand}>
                      {printer.brand}
                    </span>

                    <h3>
                      <Link
                        to={`/hardware/printers-supplies/${printer.id}`}
                      >
                        {printer.name}
                      </Link>
                    </h3>

                    <div className={styles.specifications}>
                      <div>
                        <Printer size={15} />
                        <span>
                          {printer.specifications.printTechnology}
                        </span>
                      </div>

                      <div>
                        <ScanLine size={15} />
                        <span>
                          {printer.specifications.printerType.join(', ')}
                        </span>
                      </div>

                      <div>
                        <Wifi size={15} />
                        <span>
                          {[
                            ...printer.details.wiredConnectivity,
                            ...printer.details.wirelessConnectivity,
                          ].join(', ')}
                        </span>
                      </div>

                      <div>
                        <Printer size={15} />
                        <span>
                          {printer.specifications.isoMonoPrintSpeed} (mono)
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/hardware/printers-supplies/${printer.id}`}
                      className={styles.productButton}
                    >
                      View Details
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <Search size={34} />
              <h3>No printers found</h3>
              <p>
                Try changing your filters or search criteria.
              </p>

              <button type="button" onClick={resetFilters}>
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
