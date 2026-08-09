import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { NavLink } from '@lark-apaas/client-toolkit-lite';
import { Button } from '@/components/ui/button';
import { PERSONAL_INFO } from '@/data/portfolio';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // 离屏时暂停大型渐变动画，节省 GPU
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animationState = isVisible ? 'running' : 'paused';

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background — CSS 动画走 GPU 合成层 */}
      <div className="absolute inset-0 bg-background overflow-hidden">
        {/* Radial glow 1 */}
        <div
          className="absolute top-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full bg-primary/15 blur-[120px] will-change-transform"
          style={{
            animation: `hero-glow-1 12s ease-in-out infinite ${animationState}`,
          }}
        />
        {/* Radial glow 2 */}
        <div
          className="absolute bottom-1/4 -right-1/4 w-[50vw] h-[50vw] rounded-full bg-accent/10 blur-[120px] will-change-transform"
          style={{
            animation: `hero-glow-2 15s ease-in-out infinite ${animationState}`,
          }}
        />
        {/* Radial glow 3 */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-[hsl(270_70%_60%)_/_0.08] blur-[100px] will-change-transform"
          style={{
            animation: `hero-glow-3 20s linear infinite ${animationState}`,
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, hsl(210 20% 96%) 1px, transparent 1px), linear-gradient(to bottom, hsl(210 20% 96%) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Noise overlay — 极低透明度，不影响性能 */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1700px] mx-auto px-6 lg:px-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm mb-10"
        >
          <Sparkles className="size-4 text-primary" />
          <span className="text-sm text-muted-foreground tracking-wide">
            {PERSONAL_INFO.title}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[1.05] mb-8"
        >
          <span className="block text-foreground">设计不止于视觉</span>
          <span className="block bg-gradient-to-r from-primary via-[hsl(270_70%_70%)] to-accent bg-clip-text text-transparent">
            更在于体验
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12"
        >
          {PERSONAL_INFO.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <NavLink to="#projects">
            <Button
              size="lg"
              className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              查看作品
              <ArrowDown className="size-4 ml-2" />
            </Button>
          </NavLink>
          <NavLink to="#contact">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 h-12 border-border/60 hover:border-primary hover:text-primary bg-transparent transition-all duration-300"
            >
              联系合作
            </Button>
          </NavLink>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="size-4" />
        </motion.div>
      </motion.div>

      {/* 内联 keyframes，避免额外 CSS 文件，仅作用于当前 section */}
      <style>{`
        @keyframes hero-glow-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -30px) scale(1.1); }
        }
        @keyframes hero-glow-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 40px) scale(1.15); }
        }
        @keyframes hero-glow-3 {
          0% { transform: translate(-50%, -50%) scale(1) rotate(0deg); }
          100% { transform: translate(-50%, -50%) scale(1) rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
