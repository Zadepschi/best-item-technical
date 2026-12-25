
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  HardDrive,
  Search,
  SlidersHorizontal,
  X,
  Gauge,
  Database,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { storageProducts } from '../../../data/storage';
import styles from './StoragePage.module.scss';

export function StoragePage() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [driveType, setDriveType] = useState('');
  const [capacity, setCapacity] = useState('');
  const [formFactor, setFormFactor] = useState('');
  const [interfaceType, setInterfaceType] = useState('');
  const [driveLocation, setDriveLocation] = useState('');
  const [sort, setSort] = useState('featured');

  const brands = [...new Set(storageProducts.map((item) => item.brand))];

  const driveTypes = [
    ...new Set(
      storageProducts.map((item) => item.specifications.driveType),
    ),
  ];

  const capacities = [
    ...new Set(
      storageProducts.flatMap((item) =>
        item.variants.map((variant) => variant.capacity),
      ),
    ),
  ];

  const formFactors = [
    ...new Set(
      storageProducts.map((item) => item.specifications.formFactor),
    ),
  ];

  const interfaces = [
    ...new Set(
      storageProducts.map((item) => item.specifications.interface),
    ),
  ];

  const locations = [
    ...new Set(
      storageProducts.map(
        (item) => item.specifications.internalOrExternal,
      ),
    ),
  ];

  const filteredStorage = useMemo(() => {
    const result = storageProducts.filter((item) => {
      const matchesSearch =
        `${item.brand} ${item.name} ${item.model} ${item.description}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesBrand = !brand || item.brand === brand;

      const matchesDriveType =
        !driveType || item.specifications.driveType === driveType;

      const matchesCapacity =
        !capacity ||
        item.variants.some(
          (variant) => variant.capacity === capacity,
        );

      const matchesFormFactor =
        !formFactor ||
        item.specifications.formFactor === formFactor;

      const matchesInterface =
        !interfaceType ||
        item.specifications.interface === interfaceType;

      const matchesLocation =
        !driveLocation ||
        item.specifications.internalOrExternal === driveLocation;

      return (
        matchesSearch &&
        matchesBrand &&
        matchesDriveType &&
        matchesCapacity &&
        matchesFormFactor &&
        matchesInterface &&
        matchesLocation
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
    driveType,
    capacity,
    formFactor,
    interfaceType,
    driveLocation,
    sort,
  ]);

  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setDriveType('');
    setCapacity('');
    setFormFactor('');
    setInterfaceType('');
    setDriveLocation('');
    setSort('featured');
  };

  const hasActiveFilters = Boolean(
    search ||
    brand ||
    driveType ||
    capacity ||
    formFactor ||
    interfaceType ||
    driveLocation,
  );

  return (
    <main className={styles.storagePage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Storage &amp; Hard Drives</span>
        </div>
      </div>

      {/* Compact Header */}
      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            HARDWARE CATALOG
          </span>

          <h1>Storage &amp; Hard Drives</h1>

          <p>
            Explore internal and external SSDs, hard drives and storage solutions.
          </p>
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
                placeholder="Search storage, brands or models..."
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
              <label htmlFor="storage-sort">Sort by:</label>

              <select
                id="storage-sort"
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
                <label htmlFor="storage-brand">Brand</label>
                <select
                  id="storage-brand"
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
                <label htmlFor="drive-type">Drive Type</label>
                <select
                  id="drive-type"
                  value={driveType}
                  onChange={(event) => setDriveType(event.target.value)}
                >
                  <option value="">All Types</option>
                  {driveTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="capacity-filter">Capacity</label>
                <select
                  id="capacity-filter"
                  value={capacity}
                  onChange={(event) => setCapacity(event.target.value)}
                >
                  <option value="">All Capacities</option>
                  {capacities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="form-factor">Form Factor</label>
                <select
                  id="form-factor"
                  value={formFactor}
                  onChange={(event) => setFormFactor(event.target.value)}
                >
                  <option value="">All Form Factors</option>
                  {formFactors.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="interface-filter">Interface</label>
                <select
                  id="interface-filter"
                  value={interfaceType}
                  onChange={(event) =>
                    setInterfaceType(event.target.value)
                  }
                >
                  <option value="">All Interfaces</option>
                  {interfaces.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="location-filter">Drive Location</label>
                <select
                  id="location-filter"
                  value={driveLocation}
                  onChange={(event) =>
                    setDriveLocation(event.target.value)
                  }
                >
                  <option value="">All Drives</option>
                  {locations.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className={styles.resultsHeading}>
            <div>
              <h2>Available Storage</h2>
              <span>
                {filteredStorage.length}{' '}
                {filteredStorage.length === 1 ? 'product' : 'products'} found
              </span>
            </div>
          </div>

          {filteredStorage.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredStorage.map((product) => (
                <article
                  className={styles.productCard}
                  key={product.id}
                >
                  <Link
                    to={`/hardware/storage-hard-drives/${product.id}`}
                    className={styles.productImage}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                    />
                  </Link>

                  <div className={styles.productContent}>
                    <span className={styles.brand}>
                      {product.brand}
                    </span>

                    <h3>
                      <Link
                        to={`/hardware/storage-hard-drives/${product.id}`}
                      >
                        {product.name}
                      </Link>
                    </h3>

                    <p className={styles.model}>
                      {product.model}
                    </p>

                    <div className={styles.variants}>
                      <span className={styles.variantsLabel}>
                        Available capacities
                      </span>

                      <div className={styles.capacityOptions}>
                        {product.variants.map((variant) => (
                          <span key={variant.modelNumber}>
                            {variant.capacity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.specifications}>
                      <div>
                        <HardDrive size={15} />
                        <span>
                          {product.specifications.driveType}
                        </span>
                      </div>

                      <div>
                        <Database size={15} />
                        <span>
                          {product.specifications.formFactor}
                        </span>
                      </div>

                      <div>
                        <Gauge size={15} />
                        <span>
                          Up to{' '}
                          {Math.max(
                            ...product.variants.map(
                              (variant) => variant.maxReadSpeed,
                            ),
                          ).toLocaleString()}{' '}
                          MB/s read
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/hardware/storage-hard-drives/${product.id}`}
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
              <h3>No storage products found</h3>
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
