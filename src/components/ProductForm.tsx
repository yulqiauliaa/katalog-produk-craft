import React, { useState } from 'react';
import { NewProductInput, StockStatus } from '../types/product';

interface ProductFormProps {
  categories: string[];
  onAddProduct: (newProduct: NewProductInput) => void;
}

const CUSTOM_CATEGORY_VALUE = '__custom__';

const formatRupiahPreview = (rawValue: string): string => {
  const numeric = Number(rawValue);
  if (!rawValue || Number.isNaN(numeric) || numeric <= 0) {
    return 'Rp 0';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(numeric);
};

export const ProductForm: React.FC<ProductFormProps> = ({
  categories,
  onAddProduct,
}) => {
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categories[0] ?? 'Buket Kawat Bulu',
  );
  const [customCategory, setCustomCategory] = useState<string>('');
  const [priceInput, setPriceInput] = useState<string>('');
  const [stockStatus, setStockStatus] = useState<StockStatus>('Tersedia');
  const [tag, setTag] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const handleToggleForm = () => {
    setIsFormOpen((prev) => !prev);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const resolvedCategory =
      selectedCategory === CUSTOM_CATEGORY_VALUE
        ? customCategory.trim()
        : selectedCategory.trim();
    const parsedPrice = Number(priceInput);
    const trimmedDescription = description.trim();
    const resolvedTag = tag.trim() || 'Handmade Craft Pilihan';

    if (trimmedName.length < 3) {
      setErrorMessage('Nama produk minimal terdiri dari 3 karakter.');
      return;
    }

    if (!resolvedCategory) {
      setErrorMessage('Pilih atau masukkan nama kategori produk.');
      return;
    }

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setErrorMessage('Masukkan harga produk yang valid (lebih dari Rp 0).');
      return;
    }

    if (trimmedDescription.length < 10) {
      setErrorMessage(
        'Deskripsi & spesifikasi bahan minimal 10 karakter agar informatif.',
      );
      return;
    }

    onAddProduct({
      name: trimmedName,
      category: resolvedCategory,
      price: Math.round(parsedPrice),
      stockStatus,
      description: trimmedDescription,
      tag: resolvedTag,
    });

    setName('');
    setCustomCategory('');
    setSelectedCategory(resolvedCategory);
    setPriceInput('');
    setStockStatus('Tersedia');
    setTag('');
    setDescription('');
    setErrorMessage('');
    setSuccessMessage(`"${trimmedName}" berhasil ditambahkan ke katalog.`);
  };

  return (
    <section className="form-section" aria-label="Tambah Produk Baru">
      <div className="form-section__header">
        <div>
          <h2 className="section-title">Kelola Etalase Produk</h2>
          <p className="section-subtitle">
            Tambahkan karya handmade baru ke katalog secara instan.
          </p>
        </div>

        <button
          type="button"
          className={`btn ${isFormOpen ? 'btn--ghost' : 'btn--primary'}`}
          onClick={handleToggleForm}
          aria-expanded={isFormOpen}
          aria-controls="add-product-panel"
        >
          <span className="btn__icon" aria-hidden="true">
            {isFormOpen ? '−' : '+'}
          </span>
          <span>{isFormOpen ? 'Tutup Form Produk' : 'Tambah Produk Baru'}</span>
        </button>
      </div>

      {isFormOpen && (
        <div id="add-product-panel" className="product-form-card">
          <form className="product-form" onSubmit={handleSubmit} noValidate>
            {errorMessage && (
              <div className="form-alert form-alert--error" role="alert">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="form-alert form-alert--success" role="status">
                {successMessage}
              </div>
            )}

            <div className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="product-name">
                  Nama Produk <span className="required-mark">*</span>
                </label>
                <input
                  id="product-name"
                  type="text"
                  className="form-input"
                  placeholder="Contoh: Buket Lily Kawat Bulu Cream"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="product-category">
                  Kategori Craft <span className="required-mark">*</span>
                </label>
                <select
                  id="product-category"
                  className="form-select"
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                  <option value={CUSTOM_CATEGORY_VALUE}>
                    + Kategori Baru Lainnya...
                  </option>
                </select>
              </div>

              {selectedCategory === CUSTOM_CATEGORY_VALUE && (
                <div className="form-field">
                  <label className="form-label" htmlFor="custom-category">
                    Nama Kategori Baru <span className="required-mark">*</span>
                  </label>
                  <input
                    id="custom-category"
                    type="text"
                    className="form-input"
                    placeholder="Contoh: Rajutan Crochet"
                    value={customCategory}
                    onChange={(e) => {
                      setCustomCategory(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                  />
                </div>
              )}

              <div className="form-field">
                <label className="form-label" htmlFor="product-price">
                  Harga (Rupiah) <span className="required-mark">*</span>
                </label>
                <div className="input-prefix-wrap">
                  <span className="input-prefix" aria-hidden="true">
                    Rp
                  </span>
                  <input
                    id="product-price"
                    type="number"
                    min={500}
                    step={500}
                    className="form-input form-input--prefixed"
                    placeholder="35000"
                    value={priceInput}
                    onChange={(e) => {
                      setPriceInput(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                  />
                </div>
                <span className="form-hint">
                  Pratinjau: {formatRupiahPreview(priceInput)}
                </span>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="product-stock">
                  Status Ketersediaan Stok
                </label>
                <select
                  id="product-stock"
                  className="form-select"
                  value={stockStatus}
                  onChange={(e) =>
                    setStockStatus(e.target.value as StockStatus)
                  }
                >
                  <option value="Tersedia">Tersedia</option>
                  <option value="Habis">Habis</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="product-tag">
                  Tag / Bahan Utama
                </label>
                <input
                  id="product-tag"
                  type="text"
                  className="form-input"
                  placeholder="Contoh: Kawat Bulu Pastel & Pita Satin"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                />
              </div>

              <div className="form-field form-field--full">
                <label className="form-label" htmlFor="product-description">
                  Deskripsi &amp; Spesifikasi Bahan{' '}
                  <span className="required-mark">*</span>
                </label>
                <textarea
                  id="product-description"
                  rows={3}
                  className="form-textarea"
                  placeholder="Tuliskan detail ukuran, bahan utama, finishing, atau opsi kustomisasi produk..."
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                />
              </div>
            </div>

            <div className="product-form__actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={handleToggleForm}
              >
                Batal
              </button>
              <button type="submit" className="btn btn--primary">
                Simpan ke Katalog
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
