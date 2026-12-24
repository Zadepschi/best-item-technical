
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  SlidersHorizontal,
  Monitor,
  Gauge,
  Maximize2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

import { monitors } from '../../../data/monitors';
import styles from './MonitorsPage.module.scss';

const MonitorsPage = () => {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [screenSize, setScreenSize] = useState('');
  const [resolution, setResolution] = useState('');
  const [panelType, setPanelType] = useState('');
  const [refreshRate, setRefreshRate] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const brands = [...new Set(monitors.map((item) => item.brand))];
  const screenSizes = [
    ...new Set(monitors.map((item) => item.specifications.screenSize)),
  ];
  const resolutions = [
    ...new Set(monitors.map((item) => item.specifications.resolution)),
  ];
  const panelTypes = [
    ...new Set(monitors.map((item) => item.specifications.panelType)),
  ];
  const refreshRates = [
    ...new Set(monitors.map((item) => item.specifications.refreshRate)),
  ];

  const filteredMonitors = useMemo(() => {
    let result = monitors.filter((monitor) => {
      const query = search.toLowerCase();

      const matchesSearch =
        monitor.name.toLowerCase().includes(query) ||
        monitor.brand.toLowerCase().includes(query) ||
        monitor.model.toLowerCase().includes(query);

      return (
        matchesSearch &&
        (!brand || monitor.brand === brand) &&
        (!screenSize ||
          monitor.specifications.screenSize === screenSize) &&
        (!resolution ||
          monitor.specifications.resolution === resolution) &&
        (!panelType ||
          monitor.specifications.panelType === panelType) &&
        (!refreshRate ||
          monitor.specifications.refreshRate === refreshRate)
      );
    });

    if (sortBy === 'name') {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name),
      );
    }

    if (sortBy === 'brand') {
      result = [...result].sort((a, b) =>
        a.brand.localeCompare(b.brand),
      );
    }

    return result;
  }, [
    search,
    brand,
    screenSize,
    resolution,
    panelType,
    refreshRate,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setScreenSize('');
    setResolution('');
    setPanelType('');
    setRefreshRate('');
    setSortBy('name');
  };

  const hasFilters =
    search ||
    brand ||
    screenSize ||
    resolution ||
    panelType ||
    refreshRate;

  return (
    <main className={styles.monitorsPage}>
      {/* Breadcrumbs */}
      <section className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Monitors</span>
        </div>
      </section>

      {/* Page Header */}
      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            DISPLAY TECHNOLOGY
          </span>
          <h1>Computer Monitors</h1>
          <p>
            Explore our selection of computer monitors for
            business, professional work, and everyday use.
          </p>
        </div>
      </section>

      {/* Catalog */}
      <section className={styles.catalog}>
        <div className={styles.container}>
          {/* Search and Sort */}
          <div className={styles.catalogToolbar}>
            <div className={styles.searchBox}>
              <Search size={17} />

              <input
                type="text"
                placeholder="Search monitors by brand or model..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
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
              <label htmlFor="monitor-sort">Sort by:</label>

              <select
                id="monitor-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Name</option>
                <option value="brand">Brand</option>
              </select>
            </div>
          </div>

          {/* Filters */}
          <div className={styles.filterSection}>
            <div className={styles.filterHeading}>
              <div>
                <SlidersHorizontal size={18} />
                <h2>Filter Monitors</h2>
              </div>

              {hasFilters && (
                <button
                  type="button"
                  className={styles.resetButton}
                  onClick={resetFilters}
                >
                  <RotateCcw size={13} />
                  Reset filters
                </button>
              )}
            </div>

            <div className={styles.filters}>
              <div className={styles.filterItem}>
                <label>Brand</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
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
                <label>Screen Size</label>
                <select
                  value={screenSize}
                  onChange={(e) => setScreenSize(e.target.value)}
                >
                  <option value="">All Sizes</option>
                  {screenSizes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label>Resolution</label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                >
                  <option value="">All Resolutions</option>
                  {resolutions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label>Panel Type</label>
                <select
                  value={panelType}
                  onChange={(e) => setPanelType(e.target.value)}
                >
                  <option value="">All Panels</option>
                  {panelTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label>Refresh Rate</label>
                <select
                  value={refreshRate}
                  onChange={(e) => setRefreshRate(e.target.value)}
                >
                  <option value="">All Rates</option>
                  {refreshRates.map((item) => (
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
              <h2>Available Monitors</h2>
              <span>
                {filteredMonitors.length} products found
              </span>
            </div>
          </div>

          {/* Product Grid */}
          {filteredMonitors.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredMonitors.map((monitor) => (
                <article
                  key={monitor.id}
                  className={styles.productCard}
                >
                  <Link
                    to={`/hardware/monitors/${monitor.id}`}
                    className={styles.productImage}
                  >
                    <img
                      src={monitor.images[0]}
                      alt={monitor.name}
                      loading="lazy"
                    />
                  </Link>

                  <div className={styles.productContent}>
                    <span className={styles.brand}>
                      {monitor.brand}
                    </span>

                    <h3>
                      <Link
                        to={`/hardware/monitors/${monitor.id}`}
                      >
                        {monitor.name}
                      </Link>
                    </h3>

                    <div className={styles.specifications}>
                      <div>
                        <Monitor size={14} />
                        <span>
                          {monitor.specifications.screenSize}
                        </span>
                      </div>

                      <div>
                        <Maximize2 size={14} />
                        <span>
                          {monitor.specifications.resolution}
                        </span>
                      </div>

                      <div>
                        <Gauge size={14} />
                        <span>
                          {monitor.specifications.refreshRate}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/hardware/monitors/${monitor.id}`}
                      className={styles.productButton}
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <Monitor size={38} />
              <h3>No monitors found</h3>
              <p>
                Try changing your search or filter settings.
              </p>
              <button type="button" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default MonitorsPage;
