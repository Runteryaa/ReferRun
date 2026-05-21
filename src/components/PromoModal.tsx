'use client';

import { useState } from 'react';
import { Promo } from '../data/promos';
import styles from './PromoModal.module.css';

interface OfferAccordionProps {
  promo: Promo;
  onMarkUsed: (id: string) => void;
  isUsed: boolean;
}

function OfferAccordion({ promo, onMarkUsed, isUsed }: OfferAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (promo.referralCode) {
      navigator.clipboard.writeText(promo.referralCode);
      setCopied(true);
      onMarkUsed(promo.id);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLinkClick = () => {
    onMarkUsed(promo.id);
  };

  return (
    <div className={`${styles.accordion} ${isUsed ? styles.accordionUsed : ''}`}>
      <div className={styles.accordionHeader} onClick={() => setIsOpen(!isOpen)}>
        <p className={styles.accordionTitle}>{promo.description || promo.name}</p>
        <span className={styles.accordionIcon}>{isOpen ? '▲' : '▼'}</span>
      </div>
      
      <div className={`${styles.accordionBody} ${isOpen ? styles.open : ''}`}>
        <div className={styles.offerDetails}>
          {promo.imgs && promo.imgs.length > 0 && (
            <div className={styles.bannerContainer}>
              <img src={promo.imgs[0]} alt={`${promo.name} Banner`} className={styles.bannerImage} />
            </div>
          )}

          {promo.benefits && promo.benefits.length > 0 && (
            <div className={styles.benefitsContainer}>
              <h4 className={styles.benefitsTitle}>🎁 Privileges & Benefits:</h4>
              <ul className={styles.benefitsList}>
                {promo.benefits.map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </div>
          )}

          {promo.referralCode && (
            <div className={styles.detailRow}>
              <span className={styles.label}>Code:</span>
              <button className={`${styles.actionBtn} ${styles.codeBtn}`} onClick={handleCopy}>
                {copied ? '✓ Copied!' : promo.referralCode}
              </button>
            </div>
          )}
          {promo.referralLink && (
            <div className={styles.detailRow}>
              <span className={styles.label}>Link:</span>
              <a 
                href={promo.referralLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`${styles.actionBtn} ${styles.linkBtn}`} 
                onClick={handleLinkClick}
              >
                Open Offer Link ↗
              </a>
            </div>
          )}
          {isUsed && (
            <div className={styles.usedStatusText}>✓ You have used this offer</div>
          )}
        </div>
      </div>
    </div>
  );
}

interface PromoModalProps {
  brandGroup: Promo[];
  onClose: () => void;
  onMarkUsed: (id: string) => void;
  usedPromoIds: string[];
}

export default function PromoModal({ brandGroup, onClose, onMarkUsed, usedPromoIds }: PromoModalProps) {
  const brandName = brandGroup[0]?.name;
  const category = brandGroup[0]?.category;

  if (!brandGroup || brandGroup.length === 0) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        
        <div className={styles.header}>
          <h2>{brandName}</h2>
          <span className={styles.category}>{category}</span>
        </div>
        
        <div className={styles.offersList}>
          {brandGroup.map(promo => (
            <OfferAccordion 
              key={promo.id} 
              promo={promo} 
              onMarkUsed={onMarkUsed} 
              isUsed={usedPromoIds.includes(promo.id)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
