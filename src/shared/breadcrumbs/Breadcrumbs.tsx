
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import styles from './Breadcrumbs.module.scss';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <ol className={styles.list}>
        <li>
          <Link to="/">Home</Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`}>
              <ChevronRight size={13} />

              {isLast || !item.to ? (
                <span aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
