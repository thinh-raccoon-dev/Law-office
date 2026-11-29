import { FIRM_INFO, NAV_LINKS } from '../data/firmData';
import { BrandMark } from './BrandMark';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <div className={styles.brandLockup}>
              <BrandMark variant="inverted" size={28} />
              <div>
                <p className={styles.brandName}>{FIRM_INFO.fullName}</p>
                <p className={styles.license}>{FIRM_INFO.licenseNumber}</p>
              </div>
            </div>
            <p className={styles.barNote}>{FIRM_INFO.barAssociation}.</p>
          </div>

          <div className={styles.linksCol}>
            <h3 className={styles.colTitle}>Điều hướng</h3>
            <ul className={styles.linkList}>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#dat-lich" className={styles.link}>
                  Đặt lịch tư vấn
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.officesCol}>
            <h3 className={styles.colTitle}>Địa chỉ văn phòng</h3>
            <ul className={styles.officeList}>
              {FIRM_INFO.offices.map((office) => (
                <li key={office.city}>
                  <span className={styles.officeCity}>{office.city}</span>
                  <p className={styles.officeAddress}>{office.address}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.disclaimer}>{FIRM_INFO.disclaimer}</p>
          <p className={styles.copyright}>
            © 2026 {FIRM_INFO.fullName}. Bảo lưu mọi quyền.
          </p>
        </div>
      </div>
    </footer>
  );
}
