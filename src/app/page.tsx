'use client';

import { useState, useMemo } from 'react';
import { promos, Promo } from '../data/promos';
import SearchBar from '../components/SearchBar';
import PromoCard from '../components/PromoCard';
import PromoModal from '../components/PromoModal';
import styles from './page.module.css';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrandGroup, setSelectedBrandGroup] = useState<Promo[] | null>(null);
  const [usedPromoIds, setUsedPromoIds] = useState<string[]>([]);

  const categories = useMemo(() => {
    const cats = new Set(promos.map((p) => p.category));
    return ['All', ...Array.from(cats).sort()];
  }, []);

  const filteredPromos = useMemo(() => {
    return promos.filter((promo) => {
      const matchesSearch = 
        promo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        promo.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        promo.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || promo.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const groupedPromos = useMemo(() => {
    const groups: Record<string, Promo[]> = {};
    filteredPromos.forEach(p => {
      if (!groups[p.name]) groups[p.name] = [];
      groups[p.name].push(p);
    });
    return Object.values(groups);
  }, [filteredPromos]);

  const handleMarkUsed = (id: string) => {
    if (!usedPromoIds.includes(id)) {
      setUsedPromoIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>ReferRun</h1>
        <p className={styles.subtitle}>
          Find the best referral codes and special offers for my favorite services.
        </p>
        <div className={styles.searchSection}>
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          
          <div className={styles.categoryFilters}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.categoryBtn} ${selectedCategory === category ? styles.activeCategory : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.resultsHeader}>
          <h2>Available Brands ({groupedPromos.length})</h2>
        </div>

        {groupedPromos.length > 0 ? (
          <div className={styles.grid}>
            {groupedPromos.map((brandGroup) => {
              const usedCount = brandGroup.filter(p => usedPromoIds.includes(p.id)).length;
              return (
                <PromoCard 
                  key={brandGroup[0].name} 
                  brandGroup={brandGroup} 
                  onClick={setSelectedBrandGroup}
                  usedCount={usedCount}
                />
              );
            })}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No offers found for your search criteria. Try adjusting the filters.</p>
          </div>
        )}
      </main>

      {selectedBrandGroup && (
        <PromoModal 
          brandGroup={selectedBrandGroup} 
          onClose={() => setSelectedBrandGroup(null)}
          onMarkUsed={handleMarkUsed}
          usedPromoIds={usedPromoIds}
        />
      )}

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} RunReferal. All rights reserved.</p>
      </footer>
    </div>
  );
}
