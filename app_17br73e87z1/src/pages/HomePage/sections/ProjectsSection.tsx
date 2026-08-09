import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import { MOCK_PROJECTS, type IProject } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import Image from '@/components/ui/image';

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<IProject | null>(null);

  return (
    <section id="projects" className="w-full py-24 md:py-32 relative bg-secondary/20">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent/50" />
              <span className="text-sm text-accent tracking-widest uppercase font-medium">
                Selected Works
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              精选项目
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            从品牌视觉到内容运营，从静态设计到动态影像，每个项目都是一次创意与执行的完整实践。
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="space-y-8 md:space-y-12">
          {MOCK_PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/20 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 ${
                    i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      width={1200}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-background/40" />
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <Badge
                        variant="outline"
                        className="rounded-full text-xs border-primary/30 text-primary bg-primary/5"
                      >
                        {project.role}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="size-3" />
                        {project.period}
                      </div>
                    </div>

                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-primary/80 text-sm mb-5 font-medium">
                      {project.subtitle}
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="rounded-full text-xs bg-secondary/50 text-foreground/70"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      variant="ghost"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary p-0 h-auto hover:bg-transparent hover:text-primary/80 group/btn"
                    >
                      查看详情
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project detail dialog */}
      <Dialog open={!!activeProject} onOpenChange={(open) => !open && setActiveProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
          {activeProject && (
            <>
              <div className="relative aspect-[16/9] overflow-hidden rounded-t-xl">
                <Image
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  width={1400}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="p-8 space-y-6">
                <DialogHeader className="space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <Badge
                      variant="outline"
                      className="rounded-full text-xs border-primary/30 text-primary bg-primary/5"
                    >
                      {activeProject.role}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="size-3" />
                      {activeProject.period}
                    </div>
                  </div>
                  <DialogTitle className="text-3xl font-bold tracking-tight">
                    {activeProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-primary/80 text-base font-medium">
                    {activeProject.subtitle}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div>
                  <div className="text-sm font-semibold mb-3">核心标签</div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-full text-xs bg-secondary/50 text-foreground/70"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => setActiveProject(null)}
                    variant="outline"
                    className="rounded-full"
                  >
                    <X className="size-4 mr-2" />
                    关闭
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
