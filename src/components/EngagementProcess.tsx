import { PROCESS_STEPS } from '../data/firmData';
import styles from './EngagementProcess.module.css';

export function EngagementProcess() {
  return (
    <section id="quy-trinh" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Quy trình tiếp nhận và giải quyết hồ sơ</h2>
          <p className="section-lead">
            Mọi hồ sơ pháp lý đều tuân theo bốn bước làm việc minh bạch, giúp khách hàng nắm rõ
            căn cứ pháp lý, lộ trình thời gian và mức phí trước khi quyết định đồng hành.
          </p>
        </div>

        <ol className={styles.grid}>
          {PROCESS_STEPS.map((item) => (
            <li key={item.step} className={styles.stepCard}>
              <span className={`${styles.stepNumber} tabular`}>Bước {item.step}</span>
              <h3 className={styles.stepTitle}>{item.title}</h3>
              <p className={styles.stepDescription}>{item.description}</p>
              <div className={styles.deliverable}>
                <span className={styles.deliverableLabel}>Tài liệu bàn giao</span>
                <p className={styles.deliverableText}>{item.deliverable}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
