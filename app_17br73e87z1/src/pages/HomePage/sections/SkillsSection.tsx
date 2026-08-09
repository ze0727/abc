import { motion } from 'framer-motion';
import {
  Palette,
  Sparkles,
  Video,
  FileText,
  Users,
  BarChart3,
} from 'lucide-react';
import { MOCK_SKILLS } from '@/data/portfolio';

const ICON_MAP: Record<string, typeof Palette> = {
  palette: Palette,
  sparkles: Sparkles,
  video: Video,
  'file-text': FileText,
  users: Users,
  'bar-chart': BarChart3,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full py-24 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[30vw] h-[30vw] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-[1700px] mx-auto px-6 lg:px-10 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-20 text-center max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary/50" />
            <span className="text-sm text-primary tracking-widest uppercase font-medium">
              My Skills
            </span>
            <div className="h-px w-12 bg-primary/50" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            个人优势
          </h2>
          <p className="text-muted-foreground text-lg">
            设计、运营、技术多维能力整合，为项目提供从创意到落地的全链路支持
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_SKILLS.map((skill, i) => {
            const Icon = ICON_MAP[skill.icon] ?? Sparkles;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative p-8 rounded-2xl border border-border/50 bg-card/20 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-card/40 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Glow effect on hover */}
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="size-6 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {skill.description}
                  </p>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-2">
                    {skill.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-3 py-1 rounded-full bg-secondary/50 text-foreground/70 border border-border/30"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
