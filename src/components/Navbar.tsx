import React from 'react';
import { StudentInfo } from '../types/product';

interface NavbarProps {
  student: StudentInfo;
  totalProducts: number;
  availableProducts: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  student,
  totalProducts,
  availableProducts,
}) => {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <div className="navbar__brand">
          <div className="navbar__logo" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="10" fill="#C85A32" />
              <path
                d="M18 8C19.8 12.2 22.8 14.2 27 16C22.8 17.8 19.8 19.8 18 24C16.2 19.8 13.2 17.8 9 16C13.2 14.2 16.2 12.2 18 8Z"
                fill="#FFF8F1"
              />
              <circle cx="18" cy="27.5" r="2.2" fill="#FAD7C8" />
            </svg>
          </div>
          <div>
            <div className="navbar__title-row">
              <h1 className="navbar__title">{student.catalogTitle}</h1>
              <span className="navbar__count-pill" title="Jumlah produk aktif di katalog">
                <span className="navbar__count-dot" aria-hidden="true" />
                {totalProducts} Produk Aktif ({availableProducts} Tersedia)
              </span>
            </div>
            <p className="navbar__subtitle">
              Dashboard Katalog Produk Handmade &amp; Craft
            </p>
          </div>
        </div>

        <div className="navbar__identity" aria-label="Identitas Mahasiswa">
          <div className="navbar__identity-avatar" aria-hidden="true">
            YA
          </div>
          <div className="navbar__identity-details">
            <div className="navbar__identity-main">
              <strong>{student.name}</strong>
              <span className="navbar__nim">NIM: {student.nim}</span>
            </div>
            <p className="navbar__program">
              {student.program} - {student.university}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
