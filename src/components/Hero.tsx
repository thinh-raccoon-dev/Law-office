import { ShieldCheck } from 'lucide-react';
import { FIRM_INFO } from '../data/firmData';
import styles from './Hero.module.css';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section id="top" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={`${styles.copy} hero-reveal`}>
            <h1 className={styles.headline}>
              Tư vấn pháp lý chuẩn mực và bảo&nbsp;vệ vững chắc lợi ích doanh nghiệp.
            </h1>

            <p className={styles.lead}>
              {FIRM_INFO.fullName} đồng hành cùng hội đồng quản trị, nhà đầu tư và khách hàng cá
              nhân trong các giao dịch thương mại, dự án bất động sản và giải quyết tranh chấp trọng
              yếu tại Việt Nam.
            </p>

            <div className={styles.ctaRow}>
              <button type="button" className="btn-primary" onClick={onBookClick}>
                Đặt lịch tư vấn sơ bộ
              </button>
              <a href="#linh-vuc" className="btn-secondary">
                Xem lĩnh vực hành nghề
              </a>
            </div>

            <p className={styles.assurance}>
              <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                Phản hồi trực tiếp từ luật sư thành viên trong 24 giờ làm việc, bảo mật hồ sơ theo
                Luật Luật sư.
              </span>
            </p>
          </div>

          <figure className={`${styles.figure} hero-reveal-delay`}>
            <div className={styles.imageFrame}>
              <img
                src="/images/hero-chamber.jpg"
                alt="Phòng họp tư vấn pháp lý tối giản với ánh sáng tự nhiên tại Văn phòng Luật sư An Thịnh & Cộng sự"
                width={1200}
                height={900}
                className={styles.image}
              />
            </div>
            <figcaption className={styles.caption}>
              {FIRM_INFO.barAssociation}. Tiếp nhận lịch hẹn trực tiếp tại Hà Nội, TP. Hồ Chí Minh
              và trực tuyến.
            </figcaption>
          </figure>
        </div>

        <dl className={styles.credentials} aria-label="Năng lực hành nghề">
          {FIRM_INFO.credentials.map((item) => (
            <div key={item.value} className={styles.credentialItem}>
              <dt className={`${styles.credentialValue} tabular`}>{item.value}</dt>
              <dd className={styles.credentialLabel}>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
