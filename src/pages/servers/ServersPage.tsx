
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  HardDrive,
  MemoryStick,
  Search,
  Server,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { serverProducts } from '../../data/servers';
import styles from './ServersPage.module.scss';

export function ServerPage() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [processor, setProcessor] = useState('');
  const [memory, setMemory] = useState('');
  const [storage, setStorage] = useState('');
  const [formFactor, setFormFactor] = useState('');
  const [sort, setSort] = useState('featured');

  const brands = [
    ...new Set(serverProducts.map((item) => item.brand)),
  ];

  const processors = [
    ...new Set(
      serverProducts.map((item) => item.specifications.processor),
    ),
  ];

  const memoryOptions = [
    ...new Set(
      serverProducts.map((item) => item.specifications.memory),
    ),
  ];

  const storageOptions = [
    ...new Set(
      serverProducts.map(
        (item) => item.specifications.storageProtocol,
      ),
    ),
  ];

  const formFactors = [
    ...new Set(
      serverProducts.map(
        (item) => item.specifications.formFactor,
      ),
    ),
  ];

  const filteredServers = useMemo(() => {
    const result = serverProducts.filter((server) => {
      const searchText = [
        server.brand,
        server.name,
        server.model,
        server.specifications.processor,
        server.specifications.memory,
        server.specifications.storageProtocol,
        server.specifications.formFactor,
      ]
        .join(' ')
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.trim().toLowerCase(),
      );

      const matchesBrand = !brand || server.brand === brand;

      const matchesProcessor =
        !processor ||
        server.specifications.processor === processor;

      const matchesMemory =
        !memory || server.specifications.memory === memory;

      const matchesStorage =
        !storage ||
        server.specifications.storageProtocol === storage;

      const matchesFormFactor =
        !formFactor ||
        server.specifications.formFactor === formFactor;

      return (
        matchesSearch &&
        matchesBrand &&
        matchesProcessor &&
        matchesMemory &&
        matchesStorage &&
        matchesFormFactor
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
    memory,
    storage,
    formFactor,
    sort,
  ]);

  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setProcessor('');
    setMemory('');
    setStorage('');
    setFormFactor('');
    setSort('featured');
  };

  const hasActiveFilters = Boolean(
    search ||
    brand ||
    processor ||
    memory ||
    storage ||
    formFactor,
  );

  return (
    <main className={styles.serversPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Servers</span>
        </div>
      </div>

      {/* Page Header */}
      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <div>
            <span className={styles.eyebrow}>
              HARDWARE CATALOG
            </span>

            <h1>Servers</h1>

            <p>
              Explore reliable server systems for business
              infrastructure, data storage and professional IT
              environments.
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
                placeholder="Search servers, brands or models..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search servers"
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
              <label htmlFor="server-sort">Sort by:</label>

              <select
                id="server-sort"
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
                <label htmlFor="server-brand">Brand</label>

                <select
                  id="server-brand"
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
                <label htmlFor="server-processor">Processor</label>

                <select
                  id="server-processor"
                  value={processor}
                  onChange={(event) =>
                    setProcessor(event.target.value)
                  }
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
                <label htmlFor="server-memory">Memory (RAM)</label>

                <select
                  id="server-memory"
                  value={memory}
                  onChange={(event) => setMemory(event.target.value)}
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
                <label htmlFor="server-storage">Storage Protocol</label>

                <select
                  id="server-storage"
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
                <label htmlFor="server-form-factor">Form Factor</label>

                <select
                  id="server-form-factor"
                  value={formFactor}
                  onChange={(event) =>
                    setFormFactor(event.target.value)
                  }
                >
                  <option value="">All Form Factors</option>
                  {formFactors.map((item) => (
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
              <h2>Available Servers</h2>
              <span>
                {filteredServers.length} products found
              </span>
            </div>
          </div>

          {filteredServers.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredServers.map((server) => (
                <article
                  className={styles.productCard}
                  key={server.id}
                >
                  <Link
                    to={`/hardware/servers/${server.id}`}
                    className={styles.productImage}
                  >
                    <img
                      src={server.images[0]}
                      alt={server.name}
                      loading="lazy"
                    />
                  </Link>

                  <div className={styles.productContent}>
                    <span className={styles.brand}>
                      {server.brand}
                    </span>

                    <h3>
                      <Link
                        to={`/hardware/servers/${server.id}`}
                      >
                        {server.name}
                      </Link>
                    </h3>

                    <div className={styles.specifications}>
                      <div>
                        <Cpu size={15} />
                        <span>
                          {server.specifications.processor}
                        </span>
                      </div>

                      <div>
                        <MemoryStick size={15} />
                        <span>
                          {server.specifications.memory}
                        </span>
                      </div>

                      <div>
                        <HardDrive size={15} />
                        <span>
                          {server.specifications.storageProtocol}
                        </span>
                      </div>

                      <div>
                        <Server size={15} />
                        <span>
                          {server.specifications.formFactor}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/hardware/servers/${server.id}`}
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

              <h3>No servers found</h3>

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
