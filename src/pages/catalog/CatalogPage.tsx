
import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, PackageOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

import { computers } from '@/data/computers';
import { monitors } from '@/data/monitors';
import { networkingProducts } from '@/data/networking';
import { accessories } from '@/data/accessories';

import styles from './CatalogPage.module.scss';

interface CatalogProduct {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  image: string;
  category: string;
  link: string;
  specifications: string[];
}

// Products from each category

const computerProducts: CatalogProduct[] = computers.map((item) => ({
  id: item.id,
  brand: item.brand,
  model: item.model,
  name: item.name,
  description: item.description,
  image: item.images[0],
  category: 'Computers',
  link: `/hardware/computers/${item.id}`,
  specifications: [
    item.specifications.processor,
    item.specifications.ram,
    item.specifications.storage,
    item.specifications.operatingSystem,
  ],
}));

const accessoryProducts: CatalogProduct[] = accessories.map((item) => ({
  id: item.id,
  brand: item.brand,
  model: item.model,
  name: item.name,
  description: item.description,
  image: item.images[0],
  category: 'Computer Accessories',
  link: `/hardware/computer-accessories/${item.id}`,
  specifications: [
    item.specifications.category,
    item.specifications.connectivity,
    item.specifications.mainFeature,
    item.specifications.compatibility,
  ],
}));

const monitorProducts: CatalogProduct[] = monitors.map((item) => ({
  id: item.id,
  brand: item.brand,
  model: item.model,
  name: item.name,
  description: item.description,
  image: item.images[0],
  category: 'Monitors & Displays',
  link: `/hardware/monitors/${item.id}`,
  specifications: [
    item.specifications.screenSize,
    item.specifications.resolution,
    item.specifications.refreshRate,
    item.specifications.panelType,
  ],
}));

const networkingCatalogProducts: CatalogProduct[] =
  networkingProducts.map((item) => ({
    id: item.id,
    brand: item.brand,
    model: item.model,
    name: item.name,
    description: item.description,
    image: item.images[0],
    category: 'Networking',
    link: `/hardware/networking/${item.id}`,
    specifications: [
      item.specifications.wifiStandard,
      item.specifications.wifiSpeed,
      item.specifications.wifiRange,
      `${item.specifications.satellitesIncluded} units`,
    ],
  }));

// Mix categories so products appear in a varied order.
// The order remains stable between page renders.

function mixProducts(
  categories: CatalogProduct[][],
): CatalogProduct[] {
  const mixed: CatalogProduct[] = [];
  const maxLength = Math.max(
    ...categories.map((category) => category.length),
  );

  for (let index = 0; index < maxLength; index++) {
    categories.forEach((category) => {
      if (category[index]) {
        mixed.push(category[index]);
      }
    });
  }

  return mixed;
}

const allProducts: CatalogProduct[] = mixProducts([
  computerProducts,
  accessoryProducts,
  monitorProducts,
  networkingCatalogProducts,
]);

const categories = [
  'All Products',
  'Computers',
  'Computer Accessories',
  'Monitors & Displays',
  'Networking',
];

export function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [sortOrder, setSortOrder] = useState('default');

  const filteredProducts = useMemo(() => {
    let products = [...allProducts];

    if (activeCategory !== 'All Products') {
      products = products.filter(
        (product) => product.category === activeCategory,
      );
    }

    const query = searchQuery.trim().toLowerCase();

    if (query) {
      products = products.filter((product) =>
        [
          product.name,
          product.brand,
          product.model,
          product.description,
          product.category,
          ...product.specifications,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query),
      );
    }

    if (sortOrder === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === 'name-desc') {
      products.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortOrder === 'brand') {
      products.sort((a, b) => a.brand.localeCompare(b.brand));
    }

    return products;
  }, [searchQuery, activeCategory, sortOrder]);

  return (
    <main className={styles.catalogPage}>
      <div className={styles.container}>
        <div className={styles.breadcrumbs}>
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Product Catalog</span>
        </div>

        <section className={styles.pageHeader}>
          <span className={styles.eyebrow}>
            BEST ITEM TECHNICAL
          </span>

          <h1>
            Our Product <span>Catalog</span>
          </h1>

          <p>
            Explore our selection of professional IT hardware,
            computer accessories and networking equipment.
            Find the right technology for your business.
          </p>
        </section>

        <section className={styles.catalog}>
          <div className={styles.catalogToolbar}>
            <div className={styles.searchBox}>
              <Search size={19} />

              <input
                type="text"
                placeholder="Search products, brands or models..."
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                aria-label="Search products"
              />
            </div>

            <div className={styles.sortBox}>
              <label htmlFor="catalog-sort">Sort by:</label>

              <select
                id="catalog-sort"
                value={sortOrder}
                onChange={(event) =>
                  setSortOrder(event.target.value)
                }
              >
                <option value="default">Default</option>
                <option value="name-asc">Name: A–Z</option>
                <option value="name-desc">Name: Z–A</option>
                <option value="brand">Brand</option>
              </select>
            </div>
          </div>

          <div className={styles.catalogLayout}>
            <aside className={styles.filters}>
              <div className={styles.filterHeading}>
                <h2>Categories</h2>
              </div>

              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`${styles.filterItem} ${
                    activeCategory === category ? styles.active : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>

                  {category === 'All Products' && (
                    <span className={styles.categoryCount}>
                      {allProducts.length}
                    </span>
                  )}
                </button>
              ))}
            </aside>

            <div className={styles.productsSection}>
              <div className={styles.resultsHeading}>
                <div>
                  <h2>
                    {activeCategory === 'All Products'
                      ? 'All Products'
                      : activeCategory}
                  </h2>

                  <p>
                    Showing {filteredProducts.length}{' '}
                    {filteredProducts.length === 1
                      ? 'product'
                      : 'products'}
                  </p>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className={styles.productGrid}>
                  {filteredProducts.map((product) => (
                    <article
                      key={`${product.category}-${product.id}`}
                      className={styles.productCard}
                    >
                      <Link
                        to={product.link}
                        className={styles.productImage}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                        />

                        <span className={styles.productCategory}>
                          {product.category}
                        </span>
                      </Link>

                      <div className={styles.productContent}>
                        <span className={styles.brand}>
                          {product.brand}
                        </span>

                        <h3>
                          <Link to={product.link}>
                            {product.name}
                          </Link>
                        </h3>

                        <p className={styles.model}>
                          Model: {product.model}
                        </p>

                        <p className={styles.description}>
                          {product.description}
                        </p>

                        <ul className={styles.specifications}>
                          {product.specifications
                            .filter(Boolean)
                            .map((specification, index) => (
                              <li key={index}>
                                {specification}
                              </li>
                            ))}
                        </ul>

                        <Link
                          to={product.link}
                          className={styles.productButton}
                        >
                          View Product
                          <ArrowUpRight size={18} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <PackageOpen size={38} strokeWidth={1.4} />

                  <h3>No products found</h3>

                  <p>
                    Try changing your search or selecting
                    another category.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All Products');
                      setSortOrder('default');
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
