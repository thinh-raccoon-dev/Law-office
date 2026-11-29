import { useCallback, useEffect, useRef, useState } from 'react';
import { PRACTICE_AREAS } from '../../data/firmData';
import { NoirHeader } from './NoirHeader';
import { NoirHero } from './NoirHero';
import { CourtroomShowcase } from './CourtroomShowcase';
import { NoirPracticeAndMatters } from './NoirPracticeAndMatters';
import { NoirProcessAndTeam } from './NoirProcessAndTeam';
import { NoirConsultationAndFooter } from './NoirConsultationAndFooter';
import { prefersReducedMotion } from './motion';
import styles from './NoirEdition.module.css';

export function NoirEdition() {
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(PRACTICE_AREAS[0].id);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);

  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId: number | null = null;
    let initialized = false;
    const target = { x: -999, y: -999 };
    const current = { x: -999, y: -999 };

    const animate = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;

      current.x += dx * 0.14;
      current.y += dy * 0.14;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${(current.x - 100).toFixed(1)}px, ${(current.y - 100).toFixed(1)}px, 0)`;
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      target.x = event.clientX;
      target.y = event.clientY;

      if (!initialized) {
        current.x = target.x;
        current.y = target.y;
        initialized = true;
      }

      setCursorVisible(true);
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerLeave = () => {
      setCursorVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollToConsult = useCallback((practiceId?: string) => {
    if (practiceId) {
      setSelectedPracticeId(practiceId);
    }
    const target = document.getElementById('noir-dat-lich');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setFocusTrigger((count) => count + 1);
  }, []);

  return (
    <div className="noir-edition">
      <div
        ref={glowRef}
        className={`${styles.cursorLight} ${cursorVisible ? styles.cursorLightVisible : ''}`}
        aria-hidden="true"
      />

      <a href="#noir-main" className="skip-link">
        Chuyển tới nội dung chính
      </a>

      <NoirHeader onBookClick={() => scrollToConsult()} />

      <main id="noir-main">
        <NoirHero onBookClick={() => scrollToConsult()} />
        <CourtroomShowcase />
        <NoirPracticeAndMatters onSelectPracticeForConsult={(id) => scrollToConsult(id)} />
        <NoirProcessAndTeam onRequestConsult={() => scrollToConsult()} />
        <NoirConsultationAndFooter
          selectedPracticeId={selectedPracticeId}
          focusTrigger={focusTrigger}
        />
      </main>
    </div>
  );
}
