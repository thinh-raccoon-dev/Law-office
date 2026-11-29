import { useCallback, useEffect, useRef, useState } from 'react';
import { PRACTICE_AREAS } from '../../data/firmData';
import { NoirHeader } from './NoirHeader';
import { NoirHero } from './NoirHero';
import { CourtroomShowcase } from './CourtroomShowcase';
import { NoirPracticeAndMatters } from './NoirPracticeAndMatters';
import { NoirProcessAndTeam } from './NoirProcessAndTeam';
import { NoirConsultationAndFooter } from './NoirConsultationAndFooter';
import styles from './NoirEdition.module.css';

export function NoirEdition() {
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(PRACTICE_AREAS[0].id);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);

  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      coordsRef.current = { x: event.clientX, y: event.clientY };
      setCursorVisible(true);

      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        if (glowRef.current) {
          const { x, y } = coordsRef.current;
          glowRef.current.style.transform = `translate3d(${x - 100}px, ${y - 100}px, 0)`;
        }
        rafRef.current = null;
      });
    };

    const handlePointerLeave = () => {
      setCursorVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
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
