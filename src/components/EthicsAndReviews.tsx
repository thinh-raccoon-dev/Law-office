import { CLIENT_ENDORSEMENTS, ETHICS_PRINCIPLES } from '../data/firmData';
import styles from './EthicsAndReviews.module.css';

export function EthicsAndReviews() {
  return (
    <section className="section section-subtle" aria-labelledby="ethics-heading">
      <div className="container">
        <div className={styles.layout}>
          <div>
            <h2 id="ethics-heading" className="section-title">
              Chuẩn mực hành nghề và cam kết với thân chủ
            </h2>
            <p className="section-lead">
              Niềm tin trong dịch vụ pháp lý đến từ sự nhất quán trong cách bảo vệ bí mật thông
              tin, đánh giá trung thực rủi ro và giữ vững đạo đức nghề nghiệp.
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

          <div className={styles.endorsementsColumn}>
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
  );
}
