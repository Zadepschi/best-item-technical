
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  SlidersHorizontal,
  ArrowRight,
  Cable,
  Cpu,
  Package,
} from 'lucide-react';

import { accessories } from '@/data/accessories';
import styles from './AccessoriesPage.module.scss';

export default function AccessoriesPage() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [connectivity, setConnectivity] = useState('');
  const [sort, setSort] = useState('featured');

  // Filter options
  const brands = [
    ...new Set(accessories.map((item) => item.brand)),
  ];

  const categories = [
    ...new Set(
      accessories.map((item) => item.specifications.category),
    ),
  ];

  const connections = [
    ...new Set(
      accessories.map((item) => item.specifications.connectivity),
    ),
  ];

  // Filter and sort products
  const filteredAccessories = useMemo(() => {
    const result = accessories.filter((item) => {
      const matchesSearch =
        `${item.brand} ${item.name} ${item.model} ${item.description}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesBrand =
        !brand || item.brand === brand;

      const matchesCategory =
        !category ||
        item.specifications.category === category;

      const matchesConnectivity =
        !connectivity ||
        item.specifications.connectivity === connectivity;

      return (
        matchesSearch &&
        matchesBrand &&
        matchesCategory &&
        matchesConnectivity
      );
    });

    if (sort === 'name-asc') {
      result.sort((a, b) =>
        a.name.localeCompare(b.name),
      );
    }

    if (sort === 'name-desc') {
      result.sort((a, b) =>
        b.name.localeCompare(a.name),
      );
    }

    if (sort === 'brand-asc') {
      result.sort((a, b) =>
        a.brand.localeCompare(b.brand),
      );
    }

    if (sort === 'brand-desc') {
      result.sort((a, b) =>
        b.brand.localeCompare(a.brand),
      );
    }

    return result;
  }, [search, brand, category, connectivity, sort]);

  // Active filters
  const hasActiveFilters = Boolean(
    search || brand || category || connectivity,
  );

  // Reset filters
  const resetFilters = () => {
    setSearch('');
    setBrand('');
    setCategory('');
    setConnectivity('');
    setSort('featured');
  };

  return (
    <main className={styles.accessoriesPage}>

      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <div className={styles.container}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/hardware">Hardware</Link>
          <span>/</span>
          <span>Accessories</span>
        </div>
      </div>

      {/* Page Header */}
      <section className={styles.pageHeader}>
        <div className={styles.container}>
          <div>
            <span className={styles.eyebrow}>
              HARDWARE CATALOG
            </span>

            <h1>Accessories</h1>

            <p>
              Explore computer accessories and peripherals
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
                placeholder="Search accessories, brands or models..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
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
              <label htmlFor="accessory-sort">
                Sort by:
              </label>

              <select
                id="accessory-sort"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value)
                }
              >
                <option value="featured">Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="brand-asc">Brand: A to Z</option>
                <option value="brand-desc">Brand: Z to A</option>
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

              {/* Brand */}
              <div className={styles.filterItem}>
                <label htmlFor="accessory-brand">
                  Brand
                </label>

                <select
                  id="accessory-brand"
                  value={brand}
                  onChange={(event) =>
                    setBrand(event.target.value)
                  }
                >
                  <option value="">All Brands</option>

                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div className={styles.filterItem}>
                <label htmlFor="accessory-category">
                  Category
                </label>

                <select
                  id="accessory-category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value)
                  }
                >
                  <option value="">All Categories</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Connectivity */}
              <div className={styles.filterItem}>
                <label htmlFor="accessory-connectivity">
                  Connectivity
                </label>

                <select
                  id="accessory-connectivity"
                  value={connectivity}
                  onChange={(event) =>
                    setConnectivity(event.target.value)
                  }
                >
                  <option value="">All Connections</option>

                  {connections.map((item) => (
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
              <h2>Available Accessories</h2>

              <span>
                {filteredAccessories.length} products found
              </span>
            </div>
          </div>

          {/* Product Grid */}
          {filteredAccessories.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredAccessories.map((item) => (
                <article
                  className={styles.productCard}
                  key={item.id}
                >
                  {/* Product Image */}
                  <Link
                    to={`/hardware/computer-accessories/${item.id}`}
                    className={styles.productImage}
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      loading="lazy"
                    />
                  </Link>

                  {/* Product Content */}
                  <div className={styles.productContent}>
                    <span className={styles.brand}>
                      {item.brand}
                    </span>

                    <h3>
                      <Link
                        to={`/hardware/computer-accessories/${item.id}`}
                      >
                        {item.name}
                      </Link>
                    </h3>

                    <p className={styles.description}>
                      {item.description}
                    </p>

                    {/* Specifications */}
                    <div className={styles.specifications}>
                      <div>
                        <Package size={15} />
                        <span>
                          {item.specifications.category}
                        </span>
                      </div>

                      <div>
                        <Cable size={15} />
                        <span>
                          {item.specifications.connectivity}
                        </span>
                      </div>

                      <div>
                        <Cpu size={15} />
                        <span>
                          {item.specifications.mainFeature}
                        </span>
                      </div>
                    </div>

                    {/* Details Button */}
                    <Link
                      to={`/hardware/computer-accessories/${item.id}`}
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

              <h3>No accessories found</h3>

              <p>
                Try changing your filters or search criteria.
              </p>

              <button
                type="button"
                onClick={resetFilters}
              >
                Clear all filters
              </button>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
