import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  PRACTICE_AREAS,
  SELECTED_MATTERS,
  type LegalMatter,
  type PracticeArea,
} from '../../data/firmData';
import { Reveal } from './motion';
import styles from './NoirPracticeAndMatters.module.css';

interface NoirPracticeAndMattersProps {
  onSelectPracticeForConsult: (practiceId: string) => void;
}

type FilterOption = 'Tất cả' | LegalMatter['category'];
const FILTER_OPTIONS: FilterOption[] = ['Tất cả', 'Doanh nghiệp', 'Tranh tụng', 'Bất động sản'];

export function NoirPracticeAndMatters({
  onSelectPracticeForConsult,
}: NoirPracticeAndMattersProps) {
  const [activeId, setActiveId] = useState<string>(PRACTICE_AREAS[0].id);
  const [filter, setFilter] = useState<FilterOption>('Tất cả');

  const activePractice: PracticeArea =
    PRACTICE_AREAS.find((item) => item.id === activeId) ?? PRACTICE_AREAS[0];

  const visibleMatters =
    filter === 'Tất cả'
      ? SELECTED_MATTERS
      : SELECTED_MATTERS.filter((matter) => matter.category === filter);

  return (
    <>
      <section id="noir-linh-vuc" className={styles.practiceSection}>
        <div className="container">
          <Reveal className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Lĩnh vực hành nghề chuyên sâu</h2>
            <p className={styles.sectionLead}>
              Mỗi nhóm chuyên môn do một luật sư thành viên trực tiếp phụ trách, bảo đảm hồ sơ được
              xem xét chặt chẽ cả về quy định pháp luật lẫn hiệu quả thương mại thực tế.
            </p>
          </Reveal>

          {/* Desktop Master-Detail */}
          <Reveal delayMs={60} className={styles.desktopLayout}>
            <div
              className={styles.indexColumn}
              role="tablist"
              aria-label="Danh mục lĩnh vực hành nghề"
            >
              {PRACTICE_AREAS.map((area) => {
                const isSelected = area.id === activePractice.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    id={`noir-tab-${area.id}`}
                    aria-selected={isSelected}
                    aria-controls={`noir-panel-${area.id}`}
                    className={`${styles.indexItem} ${isSelected ? styles.indexItemActive : ''}`}
                    onClick={() => setActiveId(area.id)}
                  >
                    <span className={styles.indexTitle}>{area.shortTitle}</span>
                    <span className={styles.indexLead}>{area.leadPartner}</span>
                  </button>
                );
              })}
            </div>

            <article
              key={activePractice.id}
              id={`noir-panel-${activePractice.id}`}
              role="tabpanel"
              aria-labelledby={`noir-tab-${activePractice.id}`}
              className={`${styles.detailPanel} ${styles.panelEnter}`}
            >
              <h3 className={styles.detailTitle}>{activePractice.title}</h3>
              <p className={styles.detailSummary}>{activePractice.summary}</p>

              <div className={styles.scopeBlock}>
                <h4 className={styles.subHeading}>Phạm vi công việc chính</h4>
                <ul className={styles.scopeList}>
                  {activePractice.scope.map((point) => (
                    <li key={point} className={styles.scopeItem}>
                      <Check size={16} strokeWidth={2} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.situationBox}>
                <h4 className={styles.subHeading}>Khi nào cần trao đổi sớm với luật sư</h4>
                <p className={styles.situationText}>{activePractice.typicalSituation}</p>
              </div>

              <div className={styles.detailFooter}>
                <div className={styles.partnerMeta}>
                  <span className={styles.metaLabel}>Luật sư phụ trách</span>
                  <span className={styles.metaValue}>{activePractice.leadPartner}</span>
                </div>

                <button
                  type="button"
                  className={styles.goldActionBtn}
                  onClick={() => onSelectPracticeForConsult(activePractice.id)}
                >
                  Trao đổi về lĩnh vực này
                </button>
              </div>
            </article>
          </Reveal>

          {/* Mobile Accordion */}
          <div className={styles.mobileAccordion}>
            {PRACTICE_AREAS.map((area) => {
              const isOpen = area.id === activeId;
              return (
                <div key={area.id} className={styles.accordionItem}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className={styles.accordionTrigger}
                    onClick={() => setActiveId(isOpen ? '' : area.id)}
                  >
                    <span className={styles.accordionTitle}>{area.title}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className={styles.accordionBody}>
                      <p className={styles.detailSummary}>{area.summary}</p>
                      <ul className={styles.scopeList}>
                        {area.scope.map((point) => (
                          <li key={point} className={styles.scopeItem}>
                            <Check size={16} strokeWidth={2} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className={styles.situationBox}>
                        <h4 className={styles.subHeading}>Tình huống điển hình</h4>
                        <p className={styles.situationText}>{area.typicalSituation}</p>
                      </div>
                      <button
                        type="button"
                        className={styles.goldActionBtn}
                        onClick={() => onSelectPracticeForConsult(area.id)}
                      >
                        Trao đổi về lĩnh vực này
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="noir-vu-viec" className={styles.mattersSection}>
        <div className="container">
          <div className={styles.headerRow}>
            <div>
              <h2 className={styles.sectionTitle}>Hồ sơ vụ việc tiêu biểu</h2>
              <p className={styles.sectionLead}>
                Các thương vụ và vụ việc đại diện được ẩn danh hóa theo nguyên tắc bảo mật nghề
                luật.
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

            <ul key={filter} className={`${styles.ledgerBody} ${styles.panelEnter}`}>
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
    </>
  );
}
