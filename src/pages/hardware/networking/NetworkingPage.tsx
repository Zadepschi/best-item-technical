import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  SlidersHorizontal,
  Wifi,
  Radio,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

import { networkingProducts } from '../../../data/networking';
import styles from './NetworkingPage.module.scss';

const NetworkingPage = () => {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [wifiStandard, setWifiStandard] = useState('');
  const [meshSystem, setMeshSystem] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const brands = [...new Set(networkingProducts.map((item) => item.brand))];
  const wifiStandards = [
    ...new Set(networkingProducts.map((item) => item.specifications.wifiStandard)),
  ];
  const meshOptions = [
    ...new Set(networkingProducts.map((item) => item.specifications.meshSystem)),
  ];

  const filteredProducts = useMemo(() => {
    let result = [...networkingProducts];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((item) =>
        [
          item.brand,
          item.model,
          item.name,
          item.description,
          item.specifications.wifiStandard,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query),
      );
    }

    if (brand) {
      result = result.filter((item) => item.brand === brand);
    }

    if (wifiStandard) {
      result = result.filter(
        (item) => item.specifications.wifiStandard === wifiStandard,
      );
    }

    if (meshSystem) {
      result = result.filter(
        (item) => item.specifications.meshSystem === meshSystem,
      );
    }

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === 'brand') {
      result.sort((a, b) => a.brand.localeCompare(b.brand));
    }

    return result;
  }, [search, brand, wifiStandard, meshSystem, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setWifiStandard('');
    setMeshSystem('');
    setSortBy('name');
  };

  return (
    <main className={styles.networkingPage}>
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Networking</span>
        </div>
      </div>

      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>NETWORKING SOLUTIONS</span>
          <h1>Networking Equipment</h1>
          <p>
            Discover reliable networking equipment for business connectivity,
            wireless coverage, and secure network infrastructure.
          </p>
        </div>
      </section>

      <section className={styles.catalog}>
        <div className={styles.container}>
          <div className={styles.catalogToolbar}>
            <div className={styles.searchBox}>
              <Search size={18} />
              <input
                type="text"
                placeholder="Search networking equipment..."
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
              <label htmlFor="networking-sort">Sort by</label>
              <select
                id="networking-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="name">Product name</option>
                <option value="brand">Brand</option>
              </select>
            </div>
          </div>

          <div className={styles.filterSection}>
            <div className={styles.filterHeading}>
              <div>
                <SlidersHorizontal size={18} />
                <h2>Filter Products</h2>
              </div>

              <button
                type="button"
                className={styles.resetButton}
                onClick={resetFilters}
              >
                <RotateCcw size={14} />
                Reset filters
              </button>
            </div>

            <div className={styles.filters}>
              <div className={styles.filterItem}>
                <label htmlFor="networking-brand">Brand</label>
                <select
                  id="networking-brand"
                  value={brand}
                  onChange={(event) => setBrand(event.target.value)}
                >
                  <option value="">All brands</option>
                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="networking-wifi">Wi-Fi Standard</label>
                <select
                  id="networking-wifi"
                  value={wifiStandard}
                  onChange={(event) => setWifiStandard(event.target.value)}
                >
                  <option value="">All standards</option>
                  {wifiStandards.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.filterItem}>
                <label htmlFor="networking-mesh">Mesh System</label>
                <select
                  id="networking-mesh"
                  value={meshSystem}
                  onChange={(event) => setMeshSystem(event.target.value)}
                >
                  <option value="">All</option>
                  {meshOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className={styles.resultsHeading}>
            <div>
              <h2>Available Networking Equipment</h2>
              <span>
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'} found
              </span>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredProducts.map((product) => (
                <article className={styles.productCard} key={product.id}>
                  <Link
                    to={`/hardware/networking/${product.id}`}
                    className={styles.productImage}
                  >
                    <img src={product.images[0]} alt={product.name} />
                  </Link>

                  <div className={styles.productContent}>
                    <span className={styles.brand}>{product.brand}</span>

                    <h3>
                      <Link to={`/hardware/networking/${product.id}`}>
                        {product.name}
                      </Link>
                    </h3>

                    <div className={styles.specifications}>
                      <div>
                        <Wifi size={15} />
                        <span>{product.specifications.wifiStandard}</span>
                      </div>
                      <div>
                        <Radio size={15} />
                        <span>{product.specifications.wifiSpeed}</span>
                      </div>
                      <div>
                        <ShieldCheck size={15} />
                        <span>{product.specifications.security[0]}</span>
                      </div>
                    </div>

                    <Link
                      to={`/hardware/networking/${product.id}`}
                      className={styles.productButton}
                    >
                      View Product
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <Search size={32} />
              <h3>No products found</h3>
              <p>Try changing your search or filter settings.</p>
              <button type="button" onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default NetworkingPage;