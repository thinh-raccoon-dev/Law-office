import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PARTNERS, type PartnerProfile } from '../data/firmData';
import styles from './TeamSection.module.css';

interface TeamSectionProps {
  onRequestPartnerConsult: () => void;
}

export function TeamSection({ onRequestPartnerConsult }: TeamSectionProps) {
  const [selectedPartner, setSelectedPartner] = useState<PartnerProfile | null>(null);

  useEffect(() => {
    if (!selectedPartner) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPartner(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPartner]);

  const handleBookFromDrawer = () => {
    setSelectedPartner(null);
    onRequestPartnerConsult();
  };

  return (
    <section id="doi-ngu" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Đội ngũ luật sư điều hành</h2>
          <p className="section-lead">
            Mọi hồ sơ tại An Thịnh đều được phân công một luật sư thành viên trực tiếp chịu trách
            nhiệm chuyên môn từ bước thẩm định ban đầu cho đến khi kết thúc vụ việc.
          </p>
        </div>

        <ul className={styles.grid}>
          {PARTNERS.map((partner) => (
            <li key={partner.id} className={styles.card}>
              <div className={styles.portraitFrame}>
                <img
                  src={partner.photo}
                  alt={partner.photoAlt}
                  width={600}
                  height={800}
                  loading="lazy"
                  className={styles.portrait}
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.name}>{partner.name}</h3>
                <p className={styles.role}>{partner.role}</p>

                <dl className={styles.metaList}>
                  <div className={styles.metaRow}>
                    <dt>Chuyên môn</dt>
                    <dd>{partner.specialty}</dd>
                  </div>
                  <div className={styles.metaRow}>
                    <dt>Hành nghề</dt>
                    <dd>
                      {partner.barInfo} ({partner.experienceYears})
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className={`text-link ${styles.profileBtn}`}
                  onClick={() => setSelectedPartner(partner)}
                >
                  Xem hồ sơ chi tiết
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {selectedPartner && (
        <div
          className={styles.backdrop}
          onClick={() => setSelectedPartner(null)}
          role="presentation"
        >
          <aside
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-drawer-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.drawerTop}>
              <span className={styles.drawerLabel}>Hồ sơ luật sư thành viên</span>
              <button
                type="button"
                className={styles.closeBtn}
                aria-label="Đóng hồ sơ luật sư"
                onClick={() => setSelectedPartner(null)}
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <div className={styles.drawerScroll}>
              <div className={styles.drawerHero}>
                <img
                  src={selectedPartner.photo}
                  alt={selectedPartner.photoAlt}
                  width={120}
                  height={160}
                  className={styles.drawerThumb}
                />
                <div>
                  <h3 id="partner-drawer-title" className={styles.drawerName}>
                    {selectedPartner.name}
                  </h3>
                  <p className={styles.drawerRole}>{selectedPartner.role}</p>
                  <p className={styles.drawerBar}>
                    {selectedPartner.barInfo}, {selectedPartner.experienceYears}
                  </p>
                </div>
              </div>

              <div className={styles.drawerSection}>
                <h4 className={styles.drawerHeading}>Quá trình hành nghề</h4>
                <div className={styles.bioParagraphs}>
                  {selectedPartner.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className={styles.drawerSection}>
                <h4 className={styles.drawerHeading}>Học vấn và ngôn ngữ</h4>
                <ul className={styles.bulletList}>
                  {selectedPartner.education.map((edu) => (
                    <li key={edu}>{edu}</li>
                  ))}
                  <li>Ngôn ngữ làm việc: {selectedPartner.languages}</li>
                </ul>
              </div>

              <div className={styles.drawerSection}>
                <h4 className={styles.drawerHeading}>Vụ việc và giao dịch tiêu biểu</h4>
                <ul className={styles.bulletList}>
                  {selectedPartner.representativeCases.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.drawerFooter}>
              <button type="button" className="btn-primary" onClick={handleBookFromDrawer}>
                Đặt lịch trao đổi với {selectedPartner.name}
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
