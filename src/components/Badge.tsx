import React from 'react';

export type BadgeVariant = 'category' | 'available' | 'out-of-stock' | 'tag';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  categoryName?: string;
  showDot?: boolean;
}

function getCategoryClass(categoryName?: string): string {
  const normalized = (categoryName ?? '').toLowerCase();

  if (normalized.includes('buket')) {
    return 'badge--cat-bouquet';
  }
  if (normalized.includes('gantungan') || normalized.includes('kunci')) {
    return 'badge--cat-keychain';
  }
  if (normalized.includes('gelang')) {
    return 'badge--cat-bracelet';
  }
  if (normalized.includes('charm') || normalized.includes('aksesori')) {
    return 'badge--cat-charm';
  }

  return 'badge--cat-default';
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'category',
  categoryName,
  showDot = false,
}) => {
  const variantClass =
    variant === 'category'
      ? `badge--category ${getCategoryClass(categoryName ?? label)}`
      : `badge--${variant}`;

  return (
    <span className={`badge ${variantClass}`}>
      {showDot && <span className="badge__dot" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
};
