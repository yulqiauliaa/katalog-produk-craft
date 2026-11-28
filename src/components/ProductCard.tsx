import React, { useState } from 'react';
import { Product } from '../types/product';
import { Badge } from './Badge';
import { CategoryArtwork } from './CategoryArtwork';

interface ProductCardProps {
  product: Product;
  onToggleStock: (id: string) => void;
  onDeleteProduct: (id: string) => void;
}

const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onToggleStock,
  onDeleteProduct,
}) => {
  const [isDetailVisible, setIsDetailVisible] = useState<boolean>(false);
  const isAvailable = product.stockStatus === 'Tersedia';

  const handleToggleDetail = () => {
    setIsDetailVisible((prev) => !prev);
  };

  return (
    <article
      className={`product-card ${!isAvailable ? 'product-card--out' : ''}`}
    >
      <CategoryArtwork
        category={product.category}
        stockStatus={product.stockStatus}
        productName={product.name}
      />

      <div className="product-card__body">
        <div className="product-card__badges">
          <Badge
            label={product.category}
            variant="category"
            categoryName={product.category}
          />
          <Badge
            label={product.stockStatus}
            variant={isAvailable ? 'available' : 'out-of-stock'}
            showDot
          />
        </div>

        <h3 className="product-card__title">{product.name}</h3>

        <div className="product-card__price-row">
          <p className="product-card__price">{formatRupiah(product.price)}</p>
          <Badge label={product.tag} variant="tag" />
        </div>

        {isDetailVisible && (
          <div className="product-card__detail" id={`detail-${product.id}`}>
            <p className="product-card__detail-heading">
              Deskripsi &amp; Spesifikasi Bahan
            </p>
            <p className="product-card__description">{product.description}</p>
            <div className="product-card__specs">
              <span>
                <strong>Bahan/Tag:</strong> {product.tag}
              </span>
              <span>
                <strong>Kategori:</strong> {product.category}
              </span>
            </div>
          </div>
        )}

        <div className="product-card__actions">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={handleToggleDetail}
            aria-expanded={isDetailVisible}
            aria-controls={`detail-${product.id}`}
          >
            {isDetailVisible ? 'Sembunyikan Detail' : 'Lihat Detail'}
          </button>

          <button
            type="button"
            className={`btn btn--sm ${
              isAvailable ? 'btn--outline-warn' : 'btn--outline-success'
            }`}
            onClick={() => onToggleStock(product.id)}
          >
            {isAvailable ? 'Tandai Habis' : 'Tandai Tersedia'}
          </button>

          <button
            type="button"
            className="btn btn--danger-ghost btn--sm"
            onClick={() => onDeleteProduct(product.id)}
            aria-label={`Hapus produk ${product.name}`}
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
};
