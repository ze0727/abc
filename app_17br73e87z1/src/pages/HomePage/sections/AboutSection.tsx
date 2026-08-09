import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Award, Calendar, Users, Eye } from 'lucide-react';
import { PERSONAL_INFO, MOCK_AWARDS } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import Image from '@/components/ui/image';

const STATS = [
  { icon: Eye, label: '内容阅读量', value: '5万+', sub: '推文总曝光' },
  { icon: Users, label: '团队管理', value: '15+', sub: '内容创作团队' },
  { icon: Calendar, label: '赛事落地', value: '5场', sub: '校级电竞赛事' },
  { icon: Award, label: '荣誉奖项', value: '4项', sub: '校级荣誉认证' },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-24 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-1/2 -left-1/4 w-[40vw] h-[40vw] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 lg:px-10 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary/50" />
            <span className="text-sm text-primary tracking-widest uppercase font-medium">
              About Me
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            关于我
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Avatar + intro */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Avatar / portrait frame */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/50 via-transparent to-accent/30 rounded-2xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-card border border-border/50">
                <Image
                  src="/spark/app/app_17br73e87z1/runtime/api/v1/storage/object/bucket_aadko5b5nn2ci_static/static%2Faadko4yau42gq_ve_miaoda"
                  alt="人物形象"
                  width={800}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-2xl font-bold mb-1">{PERSONAL_INFO.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {PERSONAL_INFO.title}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary shrink-0" />
                <span className="text-muted-foreground">{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary shrink-0" />
                <span className="text-muted-foreground">{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary shrink-0" />
                <span className="text-muted-foreground">{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: bio + stats + awards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                我是一名热爱设计与创意的视觉设计师，专注于将品牌理念转化为具有冲击力的视觉语言。从海报设计到品牌视觉系统，从静态画面到动态视频，我始终追求创意与技术的完美融合。
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                在校园实践中，我不仅积累了丰富的设计经验，更培养了团队管理与项目统筹能力。我相信好的设计不仅仅是视觉上的美感，更是解决问题、传递价值的有效工具。
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Badge
                  variant="outline"
                  className="rounded-full px-4 py-1 text-xs border-border/60 text-muted-foreground"
                >
                  {PERSONAL_INFO.school}
                </Badge>
                <Badge
                  variant="outline"
                  className="rounded-full px-4 py-1 text-xs border-border/60 text-muted-foreground"
                >
                  {PERSONAL_INFO.major}
                </Badge>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {STATS.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="p-5 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors duration-300"
                  >
                    <Icon className="size-5 text-primary mb-3" />
                    <div className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.sub}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Awards */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground mb-4">
                荣誉奖项
              </h3>
              <div className="flex flex-wrap gap-3">
                {MOCK_AWARDS.map((award) => (
                  <Badge
                    key={award.id}
                    variant="secondary"
                    className="px-4 py-2 text-xs rounded-full bg-secondary/50 text-foreground/80"
                  >
                    <Award className="size-3 mr-2 text-accent" />
                    {award.title}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
