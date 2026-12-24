
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { computers } from '../../../data/computers';
import styles from './ComputersPage.module.scss';

export function ComputersPage() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [processor, setProcessor] = useState('');
  const [ram, setRam] = useState('');
  const [storage, setStorage] = useState('');
  const [screenSize, setScreenSize] = useState('');
  const [touchscreen, setTouchscreen] = useState('');
  const [sort, setSort] = useState('featured');

  const brands = [...new Set(computers.map((item) => item.brand))];

  const processors = [
    ...new Set(computers.map((item) => item.specifications.processor)),
  ];

  const memoryOptions = [
    ...new Set(computers.map((item) => item.specifications.ram)),
  ];

  const storageOptions = [
    ...new Set(computers.map((item) => item.specifications.storage)),
  ];

  const screenSizes = [
    ...new Set(computers.map((item) => item.specifications.screenSize)),
  ];

  const filteredComputers = useMemo(() => {
    const result = computers.filter((computer) => {
      const matchesSearch =
        `${computer.brand} ${computer.name} ${computer.model}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesBrand = !brand || computer.brand === brand;

      const matchesProcessor =
        !processor ||
        computer.specifications.processor === processor;

      const matchesRam =
        !ram || computer.specifications.ram === ram;

      const matchesStorage =
        !storage || computer.specifications.storage === storage;

      const matchesScreen =
        !screenSize ||
        computer.specifications.screenSize === screenSize;

      const matchesTouchscreen =
        !touchscreen ||
        computer.details.touchscreen.toString() === touchscreen;

      return (
        matchesSearch &&
        matchesBrand &&
        matchesProcessor &&
        matchesRam &&
        matchesStorage &&
        matchesScreen &&
        matchesTouchscreen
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
    processor,
    ram,
    storage,
    screenSize,
    touchscreen,
    sort,
  ]);

  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setProcessor('');
    setRam('');
    setStorage('');
    setScreenSize('');
    setTouchscreen('');
    setSort('featured');
  };

  const hasActiveFilters = Boolean(
    search ||
    brand ||
    processor ||
    ram ||
    storage ||
    screenSize ||
    touchscreen
  );

  return (
    <main className={styles.computersPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Computers</span>
        </div>
      </div>

      {/* Compact Header */}
      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <div>
            <span className={styles.eyebrow}>
              HARDWARE CATALOG
            </span>

            <h1>Computers</h1>

            <p>
              Explore desktops and All-in-One computers
              from leading technology manufacturers.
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
                placeholder="Search computers, brands or models..."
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
              <label htmlFor="computer-sort">Sort by:</label>

              <select
                id="computer-sort"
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
                <label htmlFor="brand-filter">Brand</label>
                <select
                  id="brand-filter"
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
                <label htmlFor="processor-filter">Processor</label>
                <select
                  id="processor-filter"
                  value={processor}
                  onChange={(event) => setProcessor(event.target.value)}
                >
                  <option value="">All Processors</option>
                  {processors.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="ram-filter">Memory (RAM)</label>
                <select
                  id="ram-filter"
                  value={ram}
                  onChange={(event) => setRam(event.target.value)}
                >
                  <option value="">All Memory</option>
                  {memoryOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="storage-filter">Storage</label>
                <select
                  id="storage-filter"
                  value={storage}
                  onChange={(event) => setStorage(event.target.value)}
                >
                  <option value="">All Storage</option>
                  {storageOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="screen-filter">Screen Size</label>
                <select
                  id="screen-filter"
                  value={screenSize}
                  onChange={(event) => setScreenSize(event.target.value)}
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
                <label htmlFor="touch-filter">Touchscreen</label>
                <select
                  id="touch-filter"
                  value={touchscreen}
                  onChange={(event) =>
                    setTouchscreen(event.target.value)
                  }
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
              <h2>Available Computers</h2>
              <span>
                {filteredComputers.length} products found
              </span>
            </div>
          </div>

          {filteredComputers.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredComputers.map((computer) => (
                <article
                  className={styles.productCard}
                  key={computer.id}
                >
                  <Link
                    to={`/hardware/computers/${computer.id}`}
                    className={styles.productImage}
                  >
                    <img
                      src={computer.images[0]}
                      alt={computer.name}
                    />
                  </Link>

                  <div className={styles.productContent}>
                    <span className={styles.brand}>
                      {computer.brand}
                    </span>

                    <h3>
                      <Link
                        to={`/hardware/computers/${computer.id}`}
                      >
                        {computer.name}
                      </Link>
                    </h3>

                    <div className={styles.specifications}>
                      <div>
                        <Monitor size={15} />
                        <span>
                          {computer.specifications.screenSize}
                        </span>
                      </div>

                      <div>
                        <Cpu size={15} />
                        <span>
                          {computer.specifications.processor}
                        </span>
                      </div>

                      <div>
                        <MemoryStick size={15} />
                        <span>
                          {computer.specifications.ram}
                        </span>
                      </div>

                      <div>
                        <HardDrive size={15} />
                        <span>
                          {computer.specifications.storage}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/hardware/computers/${computer.id}`}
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
              <h3>No computers found</h3>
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
