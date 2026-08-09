import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import { PERSONAL_INFO } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: '邮箱',
    value: PERSONAL_INFO.email,
    copyable: true,
  },
  {
    icon: Phone,
    label: '电话',
    value: PERSONAL_INFO.phone,
    copyable: true,
  },
  {
    icon: MapPin,
    label: '所在地',
    value: PERSONAL_INFO.location,
    copyable: false,
  },
];

export default function ContactSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // 离屏时暂停大型渐变动画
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

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      toast.success('已复制到剪贴板');
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      toast.error('复制失败，请手动复制');
    }
  };

  const animationState = isVisible ? 'running' : 'paused';

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
    >
      {/* Background — CSS 动画走 GPU 合成层 */}
      <div className="absolute inset-0 bg-background overflow-hidden">
        <div
          className="absolute top-1/3 left-1/4 w-[50vw] h-[50vw] rounded-full bg-primary/12 blur-[140px] will-change-transform"
          style={{
            animation: `contact-glow-1 18s ease-in-out infinite ${animationState}`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-accent/10 blur-[120px] will-change-transform"
          style={{
            animation: `contact-glow-2 22s ease-in-out infinite ${animationState}`,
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

        {/* Noise */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1700px] mx-auto px-6 lg:px-10 w-full py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Big text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-accent/50" />
              <span className="text-sm text-accent tracking-widest uppercase font-medium">
                Get In Touch
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05] mb-8">
              <span className="block">让我们</span>
              <span className="block bg-gradient-to-r from-primary via-[hsl(270_70%_70%)] to-accent bg-clip-text text-transparent">
                一起合作
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed mb-10">
              无论是品牌设计、视觉创作还是内容运营项目，我都期待与你交流。
              有想法？欢迎随时联系。
            </p>

            <div className="flex flex-wrap gap-4">
              <UniversalLink to={`mailto:${PERSONAL_INFO.email}`}>
                <Button
                  size="lg"
                  className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                >
                  发送邮件
                  <ArrowUpRight className="size-4 ml-2" />
                </Button>
              </UniversalLink>
            </div>
          </motion.div>

          {/* Right: Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {CONTACT_ITEMS.map((item, i) => {
              const Icon = item.icon;
              const isCopied = copiedIndex === i;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative p-6 md:p-8 rounded-2xl border border-border/50 bg-card/20 backdrop-blur-sm hover:border-primary/40 hover:bg-card/40 transition-all duration-500"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-muted-foreground mb-1">
                        {item.label}
                      </div>
                      <div className="text-base md:text-lg font-medium truncate">
                        {item.value}
                      </div>
                    </div>
                    {item.copyable && (
                      <button
                        onClick={() => handleCopy(item.value, i)}
                        className="shrink-0 p-2.5 rounded-xl bg-secondary/50 hover:bg-primary/10 hover:text-primary transition-all duration-300"
                        aria-label="复制"
                      >
                        {isCopied ? (
                          <Check className="size-4 text-accent" />
                        ) : (
                          <Copy className="size-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-8 mt-4 border-t border-border/30"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold">{PERSONAL_INFO.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {PERSONAL_INFO.title}
                  </div>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  <div>{PERSONAL_INFO.school}</div>
                  <div>{PERSONAL_INFO.major}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes contact-glow-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(60px, -40px) scale(1.15); }
        }
        @keyframes contact-glow-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 30px) scale(1.2); }
        }
      `}</style>
    </section>
  );
}
