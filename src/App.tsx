import { useState } from 'react';
import {
  DEFAULT_CATEGORIES,
  INITIAL_PRODUCTS,
  STUDENT_INFO,
} from './data/initialProducts';
import { NewProductInput, Product, StockFilter } from './types/product';
import { Navbar } from './components/Navbar';
import { CatalogSummary } from './components/CatalogSummary';
import { ProductForm } from './components/ProductForm';
import { FilterBar } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { Footer } from './components/Footer';
import './App.css';

export function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stockFilter, setStockFilter] = useState<StockFilter>('Semua');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [lastDeleted, setLastDeleted] = useState<Product | null>(null);

  const availableCount = products.filter(
    (product) => product.stockStatus === 'Tersedia',
  ).length;
  const outOfStockCount = products.length - availableCount;

  const catalogCategories = Array.from(
    new Set(products.map((product) => product.category)),
  );

  const formCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...catalogCategories]),
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      normalizedQuery === '' ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.tag.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);

    const matchesStock =
      stockFilter === 'Semua' || product.stockStatus === stockFilter;

    const matchesCategory =
      selectedCategory === 'Semua' || product.category === selectedCategory;

    return matchesSearch && matchesStock && matchesCategory;
  });

  const handleAddProduct = (newProductData: NewProductInput) => {
    const uniqueId = `craft-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 6)}`;

    const createdProduct: Product = {
      id: uniqueId,
      ...newProductData,
    };

    setProducts((prev) => [createdProduct, ...prev]);
    setLastDeleted(null);
  };

  const handleToggleStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? {
              ...product,
              stockStatus:
                product.stockStatus === 'Tersedia' ? 'Habis' : 'Tersedia',
            }
          : product,
      ),
    );
  };

  const handleDeleteProduct = (productId: string) => {
    const targetProduct = products.find((item) => item.id === productId);
    if (!targetProduct) return;

    setProducts((prev) => prev.filter((item) => item.id !== productId));
    setLastDeleted(targetProduct);
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) return;
    setProducts((prev) => [lastDeleted, ...prev]);
    setLastDeleted(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStockFilter('Semua');
    setSelectedCategory('Semua');
  };

  return (
    <div className="app-shell">
      <Navbar
        student={STUDENT_INFO}
        totalProducts={products.length}
        availableProducts={availableCount}
      />

      <main className="main-content container">
        <CatalogSummary
          totalProducts={products.length}
          availableCount={availableCount}
          outOfStockCount={outOfStockCount}
          categoryCount={catalogCategories.length}
        />

        <ProductForm
          categories={formCategories}
          onAddProduct={handleAddProduct}
        />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          stockFilter={stockFilter}
          onStockFilterChange={setStockFilter}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={catalogCategories}
          totalCount={products.length}
          filteredCount={filteredProducts.length}
          stockCounts={{
            all: products.length,
            available: availableCount,
            outOfStock: outOfStockCount,
          }}
          onResetFilters={handleResetFilters}
        />

        {lastDeleted && (
          <div className="undo-banner" role="status">
            <span>
              Produk <strong>{lastDeleted.name}</strong> dihapus dari katalog.
            </span>
            <div className="undo-banner__actions">
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={handleUndoDelete}
              >
                Urungkan
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setLastDeleted(null)}
                aria-label="Tutup pemberitahuan"
              >
                Tutup
              </button>
            </div>
          </div>
        )}

        <section className="catalog-section" aria-label="Daftar Produk">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="28" fill="#F5EDE4" />
                  <path
                    d="M27 25C27 22.8 28.8 21 31 21H33C35.2 21 37 22.8 37 25V27H27V25Z"
                    stroke="#C85A32"
                    strokeWidth="2.2"
                  />
                  <rect
                    x="20"
                    y="27"
                    width="24"
                    height="18"
                    rx="4"
                    fill="#FFFDF9"
                    stroke="#C85A32"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M27 36H37"
                    stroke="#9B8E85"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h2 className="empty-state__title">Produk tidak ditemukan</h2>
              <p className="empty-state__text">
                {products.length === 0
                  ? 'Belum ada produk di dalam katalog. Gunakan tombol "Tambah Produk Baru" di atas untuk menambahkan karya pertama.'
                  : 'Tidak ada produk yang cocok dengan kata kunci pencarian atau filter kategori/stok yang dipilih.'}
              </p>
              {products.length > 0 && (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={handleResetFilters}
                >
                  Tampilkan Semua Produk
                </button>
              )}
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onToggleStock={handleToggleStock}
                  onDeleteProduct={handleDeleteProduct}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer student={STUDENT_INFO} totalProducts={products.length} />
    </div>
  );
}

export default App;
