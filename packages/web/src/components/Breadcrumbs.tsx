import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-2 text-sm">
      <li>
        <Link href="/" className="text-muted hover:text-ink hover:underline">
          Home
        </Link>
      </li>
      {items.map((item, index) => (
        <li key={item.url} className="flex items-center gap-2">
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
          {index === items.length - 1 ? (
            <span aria-current="page" className="font-semibold text-ink">
              {item.name}
            </span>
          ) : (
            <Link href={item.url} className="text-muted hover:text-ink hover:underline">
              {item.name}
            </Link>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
