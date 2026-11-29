import { useEffect, useRef, useState } from 'react';
import { Pause, Play, ShieldCheck } from 'lucide-react';
import { FIRM_INFO } from '../../data/firmData';
import { AnimatedStat, prefersReducedMotion } from './motion';
import styles from './NoirHero.module.css';

interface NoirHeroProps {
  onBookClick: () => void;
}

export function NoirHero({ onBookClick }: NoirHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion()) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const toggleAmbientVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="noir-top" className={styles.hero}>
      {/* Seamless Looping Courtroom Ambient Video Backdrop */}
      <div className={styles.backdropMedia} aria-hidden="true">
        <video
          ref={videoRef}
          className={styles.backdropVideo}
          src="/videos/courtroom-hero-ambient.mp4"
          poster="/images/noir-courtroom-hero.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div className={styles.vignette} />
        <div className={styles.lightBeamPrimary} />
        <div className={styles.lightBeamSecondary} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.topRow}>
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

          <button
            type="button"
            className={styles.ambientToggle}
            onClick={toggleAmbientVideo}
            aria-label={isPlaying ? 'Tạm dừng video nền phiên tòa' : 'Phát video nền phiên tòa'}
          >
            {isPlaying ? (
              <Pause size={13} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play size={13} strokeWidth={2} aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Tạm dừng nền' : 'Phát nền'}</span>
          </button>
        </div>

        <dl className={`${styles.credentials} hero-reveal-delay`} aria-label="Năng lực hành nghề">
          {FIRM_INFO.credentials.map((item) => (
            <div key={item.value} className={styles.credentialItem}>
              <dt className={`${styles.credentialValue} tabular`}>
                <AnimatedStat value={item.value} />
              </dt>
              <dd className={styles.credentialLabel}>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
