import React from 'react';
import { StockFilter } from '../types/product';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  stockFilter: StockFilter;
  onStockFilterChange: (status: StockFilter) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  totalCount: number;
  filteredCount: number;
  stockCounts: {
    all: number;
    available: number;
    outOfStock: number;
  };
  onResetFilters: () => void;
}

interface StockTabOption {
  value: StockFilter;
  label: string;
  count: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  stockFilter,
  onStockFilterChange,
  selectedCategory,
  onCategoryChange,
  categories,
  totalCount,
  filteredCount,
  stockCounts,
  onResetFilters,
}) => {
  const stockOptions: StockTabOption[] = [
    { value: 'Semua', label: 'Semua', count: stockCounts.all },
    { value: 'Tersedia', label: 'Tersedia', count: stockCounts.available },
    { value: 'Habis', label: 'Habis', count: stockCounts.outOfStock },
  ];

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    stockFilter !== 'Semua' ||
    selectedCategory !== 'Semua';

  return (
    <section className="filter-section" aria-label="Pencarian dan Filter Produk">
      <div className="filter-bar">
        <div className="filter-bar__search">
          <label className="sr-only" htmlFor="catalog-search">
            Cari produk berdasarkan nama atau deskripsi
          </label>
          <span className="search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16.5 16.5L21 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <input
            id="catalog-search"
            type="search"
            className="search-input"
            placeholder="Cari nama produk, deskripsi, atau bahan..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Hapus kata kunci pencarian"
            >
              ×
            </button>
          )}
        </div>

        <div
          className="filter-bar__status-group"
          role="group"
          aria-label="Filter status stok"
        >
          {stockOptions.map((option) => {
            const isActive = stockFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                onClick={() => onStockFilterChange(option.value)}
                aria-pressed={isActive}
              >
                <span>{option.label}</span>
                <span className="filter-pill__count">{option.count}</span>
              </button>
            );
          })}
        </div>

        <div className="filter-bar__category">
          <label className="sr-only" htmlFor="category-filter">
            Filter berdasarkan kategori produk
          </label>
          <select
            id="category-filter"
            className="form-select filter-select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option key="Semua" value="Semua">
              Semua Kategori
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-meta">
        <p className="filter-meta__text">
          Menampilkan <strong>{filteredCount}</strong> dari{' '}
          <strong>{totalCount}</strong> produk
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            className="filter-reset-link"
            onClick={onResetFilters}
          >
            Reset Pencarian &amp; Filter
          </button>
        )}
      </div>
    </section>
  );
};
