import React from 'react';
import { StockStatus } from '../types/product';

interface CategoryArtworkProps {
  category: string;
  stockStatus: StockStatus;
  productName: string;
}

type ThemeKey = 'bouquet' | 'keychain' | 'bracelet' | 'charm' | 'custom';

function getCategoryTheme(category: string): ThemeKey {
  const normalized = category.toLowerCase();

  if (normalized.includes('buket')) return 'bouquet';
  if (normalized.includes('gantungan') || normalized.includes('kunci')) {
    return 'keychain';
  }
  if (normalized.includes('gelang')) return 'bracelet';
  if (normalized.includes('charm') || normalized.includes('aksesori')) {
    return 'charm';
  }
  return 'custom';
}

function renderCraftIllustration(theme: ThemeKey): React.ReactNode {
  switch (theme) {
    case 'bouquet':
      return (
        <svg
          className="artwork-svg"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="58" r="44" fill="rgba(255,255,255,0.55)" />
          {/* Stems */}
          <path
            d="M46 46L57 86M60 40V86M74 46L63 86"
            stroke="#588157"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Leaves */}
          <path
            d="M48 68C38 66 36 56 44 54C49 53 52 60 48 68Z"
            fill="#74A57F"
          />
          <path
            d="M72 68C82 66 84 56 76 54C71 53 68 60 72 68Z"
            fill="#588157"
          />
          {/* Wrapping cone */}
          <path
            d="M36 62L60 102L84 62C75 68 45 68 36 62Z"
            fill="#F6D5C9"
            stroke="#C85A32"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Ribbon */}
          <path
            d="M52 78C46 73 42 80 48 84L60 80L72 84C78 80 74 73 68 78L60 80Z"
            fill="#C85A32"
          />
          {/* Three pipe-cleaner tulips */}
          <path
            d="M38 40C38 30 46 26 48 34C50 26 56 30 56 40C56 47 52 51 47 51C42 51 38 47 38 40Z"
            fill="#E07A5F"
          />
          <path
            d="M64 40C64 30 72 26 74 34C76 26 82 30 82 40C82 47 78 51 73 51C68 51 64 47 64 40Z"
            fill="#F2A68D"
          />
          <path
            d="M50 32C50 21 58 17 60 26C62 17 70 21 70 32C70 40 65 44 60 44C55 44 50 40 50 32Z"
            fill="#D4657C"
          />
        </svg>
      );

    case 'keychain':
      return (
        <svg
          className="artwork-svg"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="44" fill="rgba(255,255,255,0.55)" />
          {/* Metal clasp & ring */}
          <circle
            cx="60"
            cy="28"
            r="10"
            stroke="#5D6D7E"
            strokeWidth="3.5"
          />
          <path
            d="M60 38V48"
            stroke="#5D6D7E"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Beaded daisy petals */}
          <circle cx="60" cy="56" r="6" fill="#FFFFFF" stroke="#2E7D5B" strokeWidth="2" />
          <circle cx="71" cy="63" r="6" fill="#FFFFFF" stroke="#2E7D5B" strokeWidth="2" />
          <circle cx="67" cy="76" r="6" fill="#FFFFFF" stroke="#2E7D5B" strokeWidth="2" />
          <circle cx="53" cy="76" r="6" fill="#FFFFFF" stroke="#2E7D5B" strokeWidth="2" />
          <circle cx="49" cy="63" r="6" fill="#FFFFFF" stroke="#2E7D5B" strokeWidth="2" />
          {/* Center bead */}
          <circle cx="60" cy="67" r="6.5" fill="#F4B942" />
          {/* Accent mini beads */}
          <circle cx="60" cy="89" r="4.5" fill="#7FB69E" />
          <circle cx="60" cy="99" r="3.5" fill="#E07A5F" />
        </svg>
      );

    case 'bracelet':
      return (
        <svg
          className="artwork-svg"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="44" fill="rgba(255,255,255,0.55)" />
          {/* Bracelet cord */}
          <circle
            cx="60"
            cy="60"
            r="27"
            stroke="#B97A3C"
            strokeWidth="3"
            strokeDasharray="4 2"
          />
          {/* Beads around loop */}
          <circle cx="60" cy="33" r="6" fill="#FFFDF9" stroke="#C68B59" strokeWidth="2" />
          <circle cx="80" cy="41" r="5.5" fill="#F2B880" />
          <circle cx="87" cy="60" r="5.5" fill="#FFFDF9" stroke="#C68B59" strokeWidth="2" />
          <circle cx="79" cy="79" r="5.5" fill="#E07A5F" />
          <circle cx="41" cy="79" r="5.5" fill="#E07A5F" />
          <circle cx="33" cy="60" r="5.5" fill="#FFFDF9" stroke="#C68B59" strokeWidth="2" />
          <circle cx="40" cy="41" r="5.5" fill="#F2B880" />
          {/* Center initial charm */}
          <rect
            x="51"
            y="78"
            width="18"
            height="18"
            rx="4"
            fill="#FFFDF9"
            stroke="#9C6644"
            strokeWidth="2.5"
          />
          <path
            d="M56 91L60 82L64 91M57.5 88.5H62.5"
            stroke="#9C6644"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'charm':
      return (
        <svg
          className="artwork-svg"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="44" fill="rgba(255,255,255,0.55)" />
          {/* Ribbon bow / strap loop */}
          <path
            d="M60 20C54 20 51 28 55 34L60 40L65 34C69 28 66 20 60 20Z"
            stroke="#6D597A"
            strokeWidth="2.8"
          />
          {/* Pearl chain */}
          <circle cx="60" cy="46" r="4" fill="#FFFFFF" stroke="#9A8C98" strokeWidth="1.8" />
          <circle cx="60" cy="56" r="4" fill="#FFFFFF" stroke="#9A8C98" strokeWidth="1.8" />
          {/* Star charm */}
          <path
            d="M60 63L65 73L76 74.5L68 82L70 93L60 87.5L50 93L52 82L44 74.5L55 73L60 63Z"
            fill="#B5838D"
            stroke="#6D597A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Sparkles */}
          <path
            d="M36 44L38 49L43 51L38 53L36 58L34 53L29 51L34 49L36 44Z"
            fill="#9A8C98"
          />
          <path
            d="M86 52L87.5 55.5L91 57L87.5 58.5L86 62L84.5 58.5L81 57L84.5 55.5L86 52Z"
            fill="#9A8C98"
          />
        </svg>
      );

    default:
      return (
        <svg
          className="artwork-svg"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="44" fill="rgba(255,255,255,0.55)" />
          <path
            d="M60 28L67 45L85 46L71 58L75 76L60 66L45 76L49 58L35 46L53 45L60 28Z"
            fill="#E07A5F"
            opacity="0.88"
          />
          <circle cx="60" cy="54" r="9" fill="#FFFDF9" />
          <circle cx="36" cy="80" r="5" fill="#81B29A" />
          <circle cx="84" cy="80" r="5" fill="#F2CC8F" />
        </svg>
      );
  }
}

export const CategoryArtwork: React.FC<CategoryArtworkProps> = ({
  category,
  stockStatus,
  productName,
}) => {
  const theme = getCategoryTheme(category);
  const isOutOfStock = stockStatus === 'Habis';

  return (
    <div
      className={`product-artwork product-artwork--${theme} ${
        isOutOfStock ? 'product-artwork--out' : ''
      }`}
      role="img"
      aria-label={`Ilustrasi kategori ${category} untuk ${productName}`}
    >
      <div className="product-artwork__pattern" aria-hidden="true" />
      <div className="product-artwork__icon">{renderCraftIllustration(theme)}</div>
      <span className="product-artwork__caption">{category}</span>
      {isOutOfStock && (
        <div className="product-artwork__soldout" aria-label="Stok habis">
          <span>Stok Habis</span>
        </div>
      )}
    </div>
  );
};
