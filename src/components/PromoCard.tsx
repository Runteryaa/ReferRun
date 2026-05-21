'use client';

import { Promo } from '../data/promos';
import styles from './PromoCard.module.css';

interface PromoCardProps {
  brandGroup: Promo[];
  onClick: (brandGroup: Promo[]) => void;
  usedCount: number;
}

export default function PromoCard({ brandGroup, onClick, usedCount }: PromoCardProps) {
  const brandName = brandGroup[0].name;
  const category = brandGroup[0].category;
  const offerCount = brandGroup.length;
  const isFullyUsed = usedCount === offerCount && offerCount > 0;

  return (
    <div className={`${styles.card} ${isFullyUsed ? styles.usedCard : ''}`} onClick={() => onClick(brandGroup)}>
      <div className={styles.header}>
        <h3 className={styles.name}>{brandName}</h3>
        <span className={styles.category}>{category}</span>
      </div>
      <p className={styles.offerCount}>
        {offerCount} {offerCount === 1 ? 'Offer' : 'Offers'} Available
      </p>
      
      {usedCount > 0 && (
        <div className={styles.usedBadge}>
          {usedCount === offerCount ? '✓ All Used' : `${usedCount} / ${offerCount} Used`}
        </div>
      )}
    </div>
  );
}
