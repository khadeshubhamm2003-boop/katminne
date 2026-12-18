import { Fragment } from 'react';
import { useRouter } from '../context/RouterContext';
import type { RoutePath } from '../types/site';

export interface BreadcrumbItem {
  label: string;
  path?: RoutePath;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { navigate } = useRouter();

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--km-text-muted)]">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="hover:text-[var(--km-text)] transition-colors"
          >
            Home
          </a>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={`${item.label}-${idx}`}>
              <li aria-hidden="true">/</li>
              <li>
                {item.path && !isLast ? (
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path!);
                    }}
                    className="hover:text-[var(--km-text)] transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-[var(--km-text)] font-medium" aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
