export default function Footer() {
  return (
    <footer className="w-full border-t border-border/30 bg-background py-6">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} 刘润泽 LIU RUNZE. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <span>视觉设计 · AI设计 · 品牌设计</span>
        </div>
      </div>
    </footer>
  );
}
