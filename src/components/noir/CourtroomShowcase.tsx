import { useEffect, useRef, useState } from 'react';
import { Scale, Landmark, FileCheck2, Pause, Play } from 'lucide-react';
import { Reveal, prefersReducedMotion } from './motion';
import styles from './CourtroomShowcase.module.css';

const COURTROOM_PILLARS = [
  {
    icon: Scale,
    title: 'Chiến lược chứng cứ từ tiền tố tụng',
    description:
      'Tái lập hồ sơ chứng cứ, thư từ giao dịch và đánh giá điểm yếu của đối phương trước khi nộp đơn khởi kiện nhằm tối đa hóa vị thế thương lượng.',
  },
  {
    icon: Landmark,
    title: 'Trực tiếp tranh tụng tại Tòa án và VIAC',
    description:
      'Kinh nghiệm điều trần và phản biện trực diện trong các vụ án thương mại, hợp đồng xây dựng, tranh chấp cổ đông và bất động sản giá trị lớn.',
  },
  {
    icon: FileCheck2,
    title: 'Kiểm soát khả năng thi hành án thực tế',
    description:
      'Mọi phương án tố tụng đều đi kèm đánh giá tài sản đảm bảo, biện pháp khẩn cấp tạm thời và lộ trình thu hồi quyền lợi sau phán quyết.',
  },
];

const SCENE_TITLES = [
  'Bục luật sư & Hồ sơ tranh tụng',
  'Không gian Phiên tòa & Trọng tài',
  'Đại sảnh Công lý & Chuẩn mực pháp quyền',
];

export function CourtroomShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());
  const [sceneIndex, setSceneIndex] = useState<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion()) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const ratio = video.currentTime / video.duration;
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    const nextIdx = Math.min(SCENE_TITLES.length - 1, Math.floor(ratio * SCENE_TITLES.length));
    setSceneIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  };

  const toggleReel = () => {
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
    <section className={styles.section} aria-labelledby="courtroom-heading">
      <div className="container">
        <div className={styles.grid}>
          <Reveal variant="clip-image" className={styles.visualCol}>
            <figure className={styles.figure}>
              <div className={styles.frame}>
                <div className={styles.mediaWrap}>
                  <video
                    ref={videoRef}
                    src="/videos/courtroom-reel.mp4"
                    poster="/images/noir-courtroom-bench.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onTimeUpdate={handleTimeUpdate}
                    className={styles.video}
                    aria-label="Thước phim kiến trúc phiên tòa và không gian hành nghề luật ánh kim"
                  />
                  <div className={styles.frameGlow} aria-hidden="true" />

                  <div className={styles.hudBar}>
                    <div className={styles.sceneStatus}>
                      <span
                        className={`${styles.liveDot} ${isPlaying ? styles.liveDotActive : ''}`}
                        aria-hidden="true"
                      />
                      <span className={styles.sceneName}>{SCENE_TITLES[sceneIndex]}</span>
                    </div>

                    <button
                      type="button"
                      className={styles.reelToggle}
                      onClick={toggleReel}
                      aria-label={isPlaying ? 'Tạm dừng thước phim' : 'Phát thước phim'}
                    >
                      {isPlaying ? (
                        <Pause size={13} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Play size={13} strokeWidth={2} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className={styles.progressTrack} aria-hidden="true">
                    <div ref={progressRef} className={styles.progressFill} />
                  </div>
                </div>
              </div>
              <figcaption className={styles.caption}>
                Mỗi vụ việc tranh tụng được chuẩn bị hồ sơ lập luận phản biện song song theo hai cấp
                xét xử và kịch bản hòa giải thương mại.
              </figcaption>
            </figure>
          </Reveal>

          <div className={styles.copyCol}>
            <Reveal>
              <h2 id="courtroom-heading" className={styles.title}>
                Vững vàng trước Hội đồng xét xử và Trọng tài thương mại
              </h2>
              <p className={styles.lead}>
                Khi tranh chấp không thể khép lại trên bàn đàm phán, sự chuẩn bị sắc bén về chứng cứ
                và bản lĩnh tranh tụng trực diện quyết định trực tiếp đến tài sản và uy tín của
                doanh nghiệp.
              </p>
            </Reveal>

            <ul className={styles.pillars}>
              {COURTROOM_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className={styles.pillarItem}>
                    <Reveal delayMs={idx * 65} className={styles.pillar}>
                      <div className={styles.iconBox} aria-hidden="true">
                        <Icon size={18} strokeWidth={1.6} />
                      </div>
                      <div>
                        <h3 className={styles.pillarTitle}>{item.title}</h3>
                        <p className={styles.pillarDesc}>{item.description}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
