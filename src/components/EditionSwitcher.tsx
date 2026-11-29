import styles from './EditionSwitcher.module.css';

export type SiteEdition = 'minimal' | 'noir';

interface EditionSwitcherProps {
  edition: SiteEdition;
  onChange: (edition: SiteEdition) => void;
}

export function EditionSwitcher({ edition, onChange }: EditionSwitcherProps) {
  const isNoir = edition === 'noir';

  return (
    <div
      className={`${styles.bar} ${isNoir ? styles.barNoir : styles.barMinimal}`}
      role="region"
      aria-label="Chọn phiên bản giao diện"
    >
      <div className={`container ${styles.inner}`}>
        <span className={styles.caption}>Chế độ xem giao diện</span>
        <div className={styles.group} role="group" aria-label="Chuyển đổi giao diện">
          <button
            type="button"
            aria-pressed={edition === 'minimal'}
            className={`${styles.btn} ${edition === 'minimal' ? styles.btnActiveMinimal : ''}`}
            onClick={() => onChange('minimal')}
          >
            <span className={styles.swatchMinimal} aria-hidden="true" />
            <span>Bản 1: Tối giản</span>
          </button>

          <button
            type="button"
            aria-pressed={edition === 'noir'}
            className={`${styles.btn} ${edition === 'noir' ? styles.btnActiveNoir : ''}`}
            onClick={() => onChange('noir')}
          >
            <span className={styles.swatchNoir} aria-hidden="true" />
            <span>Bản 2: Đen &amp; Ánh kim</span>
          </button>
        </div>
      </div>
    </div>
  );
}
