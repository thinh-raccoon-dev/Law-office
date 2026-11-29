import { ShieldCheck } from 'lucide-react';
import { FIRM_INFO } from '../../data/firmData';
import styles from './NoirHero.module.css';

interface NoirHeroProps {
  onBookClick: () => void;
}

export function NoirHero({ onBookClick }: NoirHeroProps) {
  return (
    <section id="noir-top" className={styles.hero}>
      {/* Courtroom Architectural Backdrop */}
      <div className={styles.backdropMedia} aria-hidden="true">
        <img
          src="/images/noir-courtroom-hero.jpg"
          alt=""
          width={1600}
          height={900}
          className={styles.backdropImg}
        />
        <div className={styles.vignette} />
        <div className={styles.lightBeamPrimary} />
        <div className={styles.lightBeamSecondary} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={`${styles.copy} hero-reveal`}>
          <div className={styles.goldAccentRule} aria-hidden="true" />

          <h1 className={styles.headline}>
            Bản lĩnh tại phiên tòa và bảo&nbsp;vệ chuẩn mực lợi ích doanh nghiệp.
          </h1>

          <p className={styles.lead}>
            {FIRM_INFO.fullName} đại diện tranh tụng thương mại, trọng tài quốc tế và cố vấn giao
            dịch trọng yếu cho hội đồng quản trị, nhà đầu tư và thân chủ tại Việt Nam.
          </p>

          <div className={styles.ctaRow}>
            <button type="button" className={styles.goldPrimaryBtn} onClick={onBookClick}>
              Đặt lịch tư vấn sơ bộ
            </button>
            <a href="#noir-linh-vuc" className={styles.goldOutlineBtn}>
              Khám phá lĩnh vực hành nghề
            </a>
          </div>

          <p className={styles.assurance}>
            <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>
              Luật sư thành viên trực tiếp thẩm định hồ sơ trong 24 giờ làm việc, cam kết bảo mật
              tuyệt đối theo Luật Luật sư.
            </span>
          </p>
        </div>

        <dl className={`${styles.credentials} hero-reveal-delay`} aria-label="Năng lực hành nghề">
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
