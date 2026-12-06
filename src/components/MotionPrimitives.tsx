import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E6482E] via-[#F4A922] to-[#1B4D3E] z-[80] pointer-events-none"
    />
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right' | 'scale';
  delay?: number;
  className?: string;
}) {
  const variants = {
    up: { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: -16 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: 16 }, animate: { opacity: 1, x: 0 } },
    scale: { initial: { opacity: 0, scale: 0.97 }, animate: { opacity: 1, scale: 1 } },
  }[direction];

  return (
    <motion.div
      initial={variants.initial}
      whileInView={variants.animate}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.32,
        delay: Math.min(delay, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxSection({
  children,
  imageSrc,
  imageAlt,
  className = '',
}: {
  children: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className={`relative overflow-hidden ${className}`}>
      {isMobile ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
      ) : (
        <motion.img
          style={{ y }}
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-[118%] -top-[9%] object-cover pointer-events-none select-none"
        />
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

export function KineticMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="w-full overflow-hidden bg-[#18110E] text-[#FAF6F0] py-3 border-y border-[#2E221D] select-none">
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((txt, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase">{txt}</span>
            <span className="w-2 h-2 rounded-full bg-[#E6482E]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CountdownTimer({
  initialSeconds = 14235,
  compact = false,
}: {
  initialSeconds?: number;
  compact?: boolean;
}) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : initialSeconds));
    }, 1000);
    return () => window.clearInterval(id);
  }, [initialSeconds]);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  if (compact) {
    return (
      <span className="font-mono-num font-bold tracking-tight">
        {hrs}:{mins}:{secs}
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 font-mono-num">
      {[hrs, mins, secs].map((unit, i) => (
        <React.Fragment key={i}>
          <span className="px-2 py-1 rounded-md bg-[#18110E] text-[#FAF6F0] text-sm font-bold shadow-sm">
            {unit}
          </span>
          {i < 2 && <span className="font-bold text-[#E6482E]">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
