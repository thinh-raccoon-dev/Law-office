import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './motion.module.css';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useInViewOnce<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (visible || !ref.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}

interface RevealProps {
  children?: ReactNode;
  variant?: 'fade-up' | 'clip-image' | 'gold-rule';
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const { ref, visible } = useInViewOnce<HTMLDivElement>(0.1);

  const baseClass =
    variant === 'clip-image'
      ? `${styles.clipImage} ${visible ? styles.clipImageVisible : ''}`
      : variant === 'gold-rule'
        ? `${styles.goldRule} ${visible ? styles.goldRuleVisible : ''}`
        : `${styles.fadeUp} ${visible ? styles.fadeUpVisible : ''}`;

  return (
    <div
      ref={ref}
      className={`${baseClass} ${className}`.trim()}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface AnimatedStatProps {
  value: string;
  className?: string;
}

export function AnimatedStat({ value, className = '' }: AnimatedStatProps) {
  const { ref, visible } = useInViewOnce<HTMLSpanElement>(0.2);
  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? Number.parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(() =>
    prefersReducedMotion() || targetNum === null ? value : `0${suffix}`
  );

  useEffect(() => {
    if (!visible || targetNum === null) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 920;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // easeOutQuart: swift decisive start, refined settling
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(targetNum * eased);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [visible, targetNum, suffix, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function ScrollGoldRail() {
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      if (!fillRef.current) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      fillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={styles.progressTrack} aria-hidden="true">
      <div ref={fillRef} className={styles.progressFill} />
    </div>
  );
}
