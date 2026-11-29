import { useState } from 'react';
import { SELECTED_MATTERS, type LegalMatter } from '../data/firmData';
import styles from './SelectedMatters.module.css';

type FilterOption = 'Tất cả' | LegalMatter['category'];

const FILTER_OPTIONS: FilterOption[] = ['Tất cả', 'Doanh nghiệp', 'Tranh tụng', 'Bất động sản'];

export function SelectedMatters() {
  const [filter, setFilter] = useState<FilterOption>('Tất cả');

  const visibleMatters =
    filter === 'Tất cả'
      ? SELECTED_MATTERS
      : SELECTED_MATTERS.filter((matter) => matter.category === filter);

  return (
    <section id="vu-viec" className="section">
      <div className="container">
        <div className={styles.headerRow}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <h2 className="section-title">Hồ sơ vụ việc tiêu biểu</h2>
            <p className="section-lead">
              Các thương vụ và vụ việc đại diện được lược bỏ danh tính khách hàng nhằm tuân thủ
              nguyên tắc bảo mật nghề nghiệp.
            </p>
          </div>

          <div className={styles.filters} role="group" aria-label="Lọc vụ việc theo lĩnh vực">
            {FILTER_OPTIONS.map((option) => {
              const active = option === filter;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.ledger}>
          <div className={styles.ledgerHead} aria-hidden="true">
            <span>Năm</span>
            <span>Lĩnh vực</span>
            <span>Nội dung vụ việc</span>
            <span>Kết quả pháp lý</span>
          </div>

          <ul className={styles.ledgerBody}>
            {visibleMatters.map((matter) => (
              <li key={matter.id} className={styles.ledgerRow}>
                <div className={`${styles.cellYear} tabular`}>{matter.year}</div>

                <div className={styles.cellCategory}>
                  <span className={styles.categoryName}>{matter.category}</span>
                  <span className={styles.sectorName}>{matter.sector}</span>
                </div>

                <div className={styles.cellTitle}>{matter.title}</div>

                <div className={styles.cellOutcome}>{matter.outcome}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
