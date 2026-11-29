import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { PRACTICE_AREAS, type PracticeArea } from '../data/firmData';
import styles from './PracticeAreas.module.css';

interface PracticeAreasProps {
  onSelectPracticeForConsult: (practiceId: string) => void;
}

export function PracticeAreas({ onSelectPracticeForConsult }: PracticeAreasProps) {
  const [activeId, setActiveId] = useState<string>(PRACTICE_AREAS[0].id);

  const activePractice: PracticeArea =
    PRACTICE_AREAS.find((item) => item.id === activeId) ?? PRACTICE_AREAS[0];

  return (
    <section id="linh-vuc" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Lĩnh vực hành nghề chuyên sâu</h2>
          <p className="section-lead">
            Mỗi nhóm chuyên môn do một luật sư thành viên trực tiếp phụ trách, bảo đảm hồ sơ được
            xem xét chặt chẽ cả về quy định pháp luật lẫn hiệu quả thương mại thực tế.
          </p>
        </div>

        {/* Desktop Master-Detail Index */}
        <div className={styles.desktopLayout}>
          <div className={styles.indexColumn} role="tablist" aria-label="Danh mục lĩnh vực hành nghề">
            {PRACTICE_AREAS.map((area) => {
              const isSelected = area.id === activePractice.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  id={`tab-${area.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${area.id}`}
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
            id={`panel-${activePractice.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePractice.id}`}
            className={styles.detailPanel}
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
                className="btn-primary"
                onClick={() => onSelectPracticeForConsult(activePractice.id)}
              >
                Trao đổi về lĩnh vực này
              </button>
            </div>
          </article>
        </div>

        {/* Mobile / Tablet Accordion */}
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
                      className="btn-primary"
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
  );
}
