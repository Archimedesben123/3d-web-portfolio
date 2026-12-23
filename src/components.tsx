import { useEffect, useMemo, useRef, useState, type ElementType, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

export const ContactButton = () => (
  <a href="mailto:hello@example.com"
    className="inline-block shrink-0 rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white"
    style={{
      background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
      boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
      outline: '2px solid white', outlineOffset: '-3px',
    }}>Contact Me</a>
);

export const LiveProjectButton = () => (
  <a href="#" className="inline-block rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors">Live Project</a>
);

type FadeProps = { children: ReactNode; as?: ElementType; delay?: number; duration?: number; x?: number; y?: number; className?: string };

export function FadeIn({ children, as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className }: FadeProps) {
  const Tag = useMemo(() => motion.create(as as 'div'), [as]);
  return (
    <Tag className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </Tag>
  );
}

export function Magnet({ children, padding = 150, strength = 3, activeTransition = 'transform 0.3s ease-out', inactiveTransition = 'transform 0.6s ease-in-out' }:
  { children: ReactNode; padding?: number; strength?: number; activeTransition?: string; inactiveTransition?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, set] = useState({ x: 0, y: 0, active: false });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: MouseEvent) => {
      const r = ref.current!.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const active = Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
      set(active ? { x: dx / strength, y: dy / strength, active } : { x: 0, y: 0, active });
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [padding, strength]);
  return (
    <div ref={ref}>
      <div style={{ transform: `translate3d(${state.x}px, ${state.y}px, 0)`, transition: state.active ? activeTransition : inactiveTransition, willChange: 'transform' }}>{children}</div>
    </div>
  );
}

function Char({ c, progress, range }: { c: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block" aria-hidden>
      <span className="invisible">{c}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>{c}</motion.span>
    </span>
  );
}

export function AnimatedText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  let i = 0;
  return (
    <p ref={ref} className={className} style={style}>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, w) => {
        const start = i;
        i += word.length + 1;
        return (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((c, k) => <Char key={k} c={c} progress={scrollYProgress} range={[(start + k) / text.length, (start + k + 1) / text.length]} />)}
            </span>{' '}
          </span>
        );
      })}
    </p>
  );
}
