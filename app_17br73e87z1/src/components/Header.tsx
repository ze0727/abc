import { NavLink } from '@lark-apaas/client-toolkit-lite';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NAV_ITEMS = [
  { label: '首页', href: '#hero' },
  { label: '关于', href: '#about' },
  { label: '作品', href: '#projects' },
  { label: '能力', href: '#skills' },
  { label: '联系', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/70 backdrop-blur-xl border-b border-border/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <NavLink
            to="#hero"
            className="text-lg font-bold tracking-wider text-foreground hover:text-primary transition-colors"
          >
            LIU<span className="text-primary">.</span>RUNZE
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors duration-300 ${
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <NavLink to="#contact">
              <Button
                variant="outline"
                className="rounded-full border-border/60 hover:border-primary hover:text-primary transition-all duration-300"
              >
                联系我
              </Button>
            </NavLink>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="菜单"
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border/40">
          <nav className="max-w-[1700px] mx-auto px-6 py-6 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base py-2 text-foreground/80 hover:text-primary transition-colors"
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2"
            >
              <Button
                variant="outline"
                className="w-full rounded-full border-border/60"
              >
                联系我
              </Button>
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
