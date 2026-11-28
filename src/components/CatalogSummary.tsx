import React from 'react';

interface CatalogSummaryProps {
  totalProducts: number;
  availableCount: number;
  outOfStockCount: number;
  categoryCount: number;
}

interface SummaryCardItem {
  id: string;
  label: string;
  value: number;
  note: string;
  tone: 'total' | 'available' | 'out' | 'category';
  icon: React.ReactNode;
}

export const CatalogSummary: React.FC<CatalogSummaryProps> = ({
  totalProducts,
  availableCount,
  outOfStockCount,
  categoryCount,
}) => {
  const summaryCards: SummaryCardItem[] = [
    {
      id: 'total-products',
      label: 'Total Produk',
      value: totalProducts,
      note: 'Item terdaftar di katalog',
      tone: 'total',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'available-stock',
      label: 'Stok Tersedia',
      value: availableCount,
      note: 'Siap dipesan pelanggan',
      tone: 'available',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M8.5 12.2L11 14.7L15.8 9.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'out-of-stock',
      label: 'Stok Habis',
      value: outOfStockCount,
      note: 'Menunggu produksi ulang',
      tone: 'out',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M12 8V12.5M12 16H12.01"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 'category-count',
      label: 'Jumlah Kategori',
      value: categoryCount,
      note: 'Variasi lini kerajinan',
      tone: 'category',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      ),
    },
  ];

  return (
    <section className="summary-section" aria-label="Ringkasan Statistik Katalog">
      <div className="summary-grid">
        {summaryCards.map((item) => (
          <article key={item.id} className={`summary-card summary-card--${item.tone}`}>
            <div className="summary-card__top">
              <span className="summary-card__label">{item.label}</span>
              <span className="summary-card__icon">{item.icon}</span>
            </div>
            <p className="summary-card__value">{item.value}</p>
            <p className="summary-card__note">{item.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
