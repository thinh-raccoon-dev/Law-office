import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  CLIENT_ENDORSEMENTS,
  ETHICS_PRINCIPLES,
  LEGAL_INSIGHTS,
  PARTNERS,
  PROCESS_STEPS,
  type LegalInsight,
  type PartnerProfile,
} from '../../data/firmData';
import { Reveal } from './motion';
import styles from './NoirProcessAndTeam.module.css';

interface NoirProcessAndTeamProps {
  onRequestConsult: () => void;
}

export function NoirProcessAndTeam({ onRequestConsult }: NoirProcessAndTeamProps) {
  const [selectedPartner, setSelectedPartner] = useState<PartnerProfile | null>(null);
  const [activeArticle, setActiveArticle] = useState<LegalInsight | null>(null);

  useEffect(() => {
    if (!selectedPartner && !activeArticle) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPartner(null);
        setActiveArticle(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPartner, activeArticle]);

  const handleBookFromOverlay = () => {
    setSelectedPartner(null);
    setActiveArticle(null);
    onRequestConsult();
  };

  return (
    <>
      {/* 4-Step Process */}
      <section id="noir-quy-trinh" className={styles.processSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Quy trình tiếp nhận và giải quyết hồ sơ</h2>
            <p className={styles.sectionLead}>
              Bốn bước làm việc chuẩn mực và minh bạch giúp thân chủ nắm chắc cơ sở pháp lý, tiến độ
              và biểu phí trước khi quyết định đồng hành.
            </p>
          </div>

          <ol className={styles.processGrid}>
            {PROCESS_STEPS.map((item, idx) => (
              <li key={item.step}>
                <Reveal delayMs={idx * 55} className={styles.stepCard}>
                  <span className={`${styles.stepNumber} tabular`}>Bước {item.step}</span>
                  <h3 className={styles.stepTitle}>{item.title}</h3>
                  <p className={styles.stepDescription}>{item.description}</p>
                  <div className={styles.deliverable}>
                    <span className={styles.deliverableLabel}>Tài liệu bàn giao</span>
                    <p className={styles.deliverableText}>{item.deliverable}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team Section */}
      <section id="noir-doi-ngu" className={styles.teamSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Đội ngũ luật sư điều hành</h2>
            <p className={styles.sectionLead}>
              Mỗi vụ việc được trực tiếp điều hành bởi luật sư thành viên dày dạn kinh nghiệm tại
              Tòa án, Trọng tài thương mại và các giao dịch doanh nghiệp trọng yếu.
            </p>
          </div>

          <ul className={styles.teamGrid}>
            {PARTNERS.map((partner, idx) => (
              <li key={partner.id}>
                <Reveal delayMs={idx * 70} className={styles.partnerCard}>
                  <div className={styles.portraitFrame}>
                    <img
                      src={partner.photo}
                      alt={partner.photoAlt}
                      width={600}
                      height={750}
                      loading="lazy"
                      className={styles.portrait}
                    />
                    <div className={styles.portraitSheen} aria-hidden="true" />
                  </div>

                  <div className={styles.partnerBody}>
                    <h3 className={styles.partnerName}>{partner.name}</h3>
                    <p className={styles.partnerRole}>{partner.role}</p>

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
                      className={styles.goldTextLink}
                      onClick={() => setSelectedPartner(partner)}
                    >
                      Xem hồ sơ chi tiết
                    </button>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ethics & Endorsements */}
      <section className={styles.ethicsSection} aria-labelledby="noir-ethics-heading">
        <div className="container">
          <div className={styles.ethicsLayout}>
            <div>
              <h2 id="noir-ethics-heading" className={styles.sectionTitle}>
                Chuẩn mực hành nghề và cam kết với thân chủ
              </h2>
              <p className={styles.sectionLead}>
                Sự tin cậy dài lâu được xây dựng trên nguyên tắc bảo mật nghiêm ngặt, độc lập lợi
                ích và phân tích rủi ro trung thực.
              </p>

              <ul className={styles.principles}>
                {ETHICS_PRINCIPLES.map((item) => (
                  <li key={item.title} className={styles.principleItem}>
                    <h3 className={styles.principleTitle}>{item.title}</h3>
                    <p className={styles.principleDesc}>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.endorsementsCol}>
              <h3 className={styles.columnHeading}>Góc nhìn từ khách hàng doanh nghiệp</h3>
              <div className={styles.quotes}>
                {CLIENT_ENDORSEMENTS.map((item) => (
                  <blockquote key={item.organization} className={styles.quoteBlock}>
                    <p className={styles.quoteText}>“{item.quote}”</p>
                    <footer className={styles.quoteFooter}>
                      <span className={styles.authorRole}>{item.authorRole}</span>
                      <span className={styles.authorOrg}>{item.organization}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Insights */}
      <section id="noir-an-pham" className={styles.insightsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Phân tích và bản tin pháp lý</h2>
            <p className={styles.sectionLead}>
              Góc nhìn thực tiễn từ hồ sơ giao dịch và phiên tòa giúp doanh nghiệp chủ động nhận
              diện rủi ro pháp lý từ sớm.
            </p>
          </div>

          <ul className={styles.insightsGrid}>
            {LEGAL_INSIGHTS.map((article) => (
              <li key={article.id} className={styles.articleCard}>
                <div className={styles.articleMeta}>
                  <span className={styles.articleTopic}>{article.topic}</span>
                  <time className={`${styles.articleDate} tabular`}>{article.publishedAt}</time>
                </div>

                <h3 className={styles.articleTitle}>{article.title}</h3>
                <p className={styles.articleExcerpt}>{article.excerpt}</p>

                <div className={styles.articleFooter}>
                  <span className={styles.articleAuthor}>{article.author}</span>
                  <button
                    type="button"
                    className={styles.goldTextLink}
                    onClick={() => setActiveArticle(article)}
                  >
                    Đọc phân tích
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partner Slide-over Drawer */}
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
            aria-labelledby="noir-partner-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.overlayTop}>
              <span className={styles.overlayLabel}>Hồ sơ luật sư thành viên</span>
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
                  <h3 id="noir-partner-title" className={styles.drawerName}>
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

            <div className={styles.overlayFooter}>
              <button
                type="button"
                className={styles.goldPrimaryFull}
                onClick={handleBookFromOverlay}
              >
                Đặt lịch trao đổi với {selectedPartner.name}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Article Reading Modal */}
      {activeArticle && (
        <div
          className={styles.backdropCenter}
          onClick={() => setActiveArticle(null)}
          role="presentation"
        >
          <article
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="noir-article-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.overlayTop}>
              <div className={styles.modalMeta}>
                <span className={styles.articleTopic}>{activeArticle.topic}</span>
                <span className={`${styles.articleDate} tabular`}>
                  {activeArticle.publishedAt}, {activeArticle.readingTime}
                </span>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                aria-label="Đóng bài phân tích"
                onClick={() => setActiveArticle(null)}
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <h3 id="noir-article-title" className={styles.modalTitle}>
                {activeArticle.title}
              </h3>
              <p className={styles.modalAuthor}>Tác giả: {activeArticle.author}</p>

              <div className={styles.articleSections}>
                {activeArticle.sections.map((section) => (
                  <div key={section.heading} className={styles.articleSection}>
                    <h4 className={styles.sectionHeading}>{section.heading}</h4>
                    <p className={styles.sectionText}>{section.body}</p>
                  </div>
                ))}
              </div>

              <div className={styles.takeawayBox}>
                <span className={styles.takeawayLabel}>Khuyến nghị thực tiễn</span>
                <p className={styles.takeawayText}>{activeArticle.takeaway}</p>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <span className={styles.modalNote}>
                Cần rà soát tình huống cụ thể theo hồ sơ của bạn?
              </span>
              <button
                type="button"
                className={styles.goldPrimaryCompact}
                onClick={handleBookFromOverlay}
              >
                Đặt lịch trao đổi
              </button>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
