import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { LEGAL_INSIGHTS, type LegalInsight } from '../data/firmData';
import styles from './LegalInsights.module.css';

interface LegalInsightsProps {
  onConsultFromArticle: () => void;
}

export function LegalInsights({ onConsultFromArticle }: LegalInsightsProps) {
  const [activeArticle, setActiveArticle] = useState<LegalInsight | null>(null);

  useEffect(() => {
    if (!activeArticle) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveArticle(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeArticle]);

  const handleConsultClick = () => {
    setActiveArticle(null);
    onConsultFromArticle();
  };

  return (
    <section id="an-pham" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Phân tích và bản tin pháp lý</h2>
          <p className="section-lead">
            Các bài viết ngắn gọn từ thực tiễn hành nghề giúp doanh nghiệp và cá nhân chủ động nhận
            diện rủi ro trước khi ký kết hợp đồng hoặc giao dịch tài sản.
          </p>
        </div>

        <ul className={styles.grid}>
          {LEGAL_INSIGHTS.map((article) => (
            <li key={article.id} className={styles.articleCard}>
              <div className={styles.meta}>
                <span className={styles.topic}>{article.topic}</span>
                <time className={`${styles.date} tabular`}>{article.publishedAt}</time>
              </div>

              <h3 className={styles.title}>{article.title}</h3>
              <p className={styles.excerpt}>{article.excerpt}</p>

              <div className={styles.cardFooter}>
                <span className={styles.author}>{article.author}</span>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setActiveArticle(article)}
                >
                  Đọc phân tích
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {activeArticle && (
        <div
          className={styles.backdrop}
          onClick={() => setActiveArticle(null)}
          role="presentation"
        >
          <article
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalTop}>
              <div className={styles.modalMeta}>
                <span className={styles.topic}>{activeArticle.topic}</span>
                <span className={`${styles.date} tabular`}>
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
              <h3 id="article-modal-title" className={styles.modalTitle}>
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
              <button type="button" className="btn-primary" onClick={handleConsultClick}>
                Đặt lịch trao đổi
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
