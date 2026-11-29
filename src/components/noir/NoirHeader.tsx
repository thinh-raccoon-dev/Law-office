import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { FIRM_INFO, NAV_LINKS } from '../../data/firmData';
import { NoirBrandMark } from './NoirBrandMark';
import { ScrollGoldRail } from './motion';
import styles from './NoirHeader.module.css';

interface NoirHeaderProps {
  onBookClick: () => void;
}

export function NoirHeader({ onBookClick }: NoirHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleMobileBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#noir-top" className={styles.brand} aria-label={FIRM_INFO.fullName}>
          <NoirBrandMark size={30} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{FIRM_INFO.shortName} &amp; Cộng sự</span>
            <span className={styles.brandSub}>Văn phòng Luật sư</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Điều hướng chính">
          <ul className={styles.navList}>
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={`#noir-${item.href.slice(1)}`} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href={FIRM_INFO.phoneHref} className={`${styles.phoneLink} tabular`}>
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{FIRM_INFO.phoneDisplay}</span>
          </a>
          <button type="button" className={styles.goldBtn} onClick={onBookClick}>
            Đặt lịch tư vấn
          </button>
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="noir-mobile-drawer"
          aria-label="Mở trình đơn điều hướng"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={22} strokeWidth={1.75} />
        </button>
      </div>

      <ScrollGoldRail />

      {menuOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setMenuOpen(false)}
          role="presentation"
        >
          <div
            id="noir-mobile-drawer"
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Trình đơn điều hướng"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.drawerHeader}>
              <span className={styles.drawerTitle}>{FIRM_INFO.shortName} &amp; Cộng sự</span>
              <button
                type="button"
                className={styles.closeBtn}
                aria-label="Đóng trình đơn"
                onClick={() => setMenuOpen(false)}
              >
                <X size={22} strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Điều hướng di động">
              <ul className={styles.drawerLinks}>
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={`#noir-${item.href.slice(1)}`}
                      className={styles.drawerLink}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.drawerFooter}>
              <a href={FIRM_INFO.phoneHref} className={`${styles.drawerPhone} tabular`}>
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Tổng đài trực tiếp: {FIRM_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                className={`${styles.goldBtn} ${styles.drawerCta}`}
                onClick={handleMobileBook}
              >
                Đặt lịch tư vấn
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
