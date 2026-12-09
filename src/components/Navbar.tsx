import { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Compass,
  FileText,
  Home,
  Layers,
  Menu,
  Moon,
  Network,
  Search,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import type { StudentProfile, ThemeMode } from '../hooks/useLearningStore';

export type AppRoute =
  | { page: 'home' }
  | { page: 'subjects' }
  | { page: 'subject'; subjectId: 'cs701' | 'cs702d' | 'cs703a' }
  | { page: 'unit'; subjectId: 'cs701' | 'cs702d' | 'cs703a'; unitCode: 'U1' | 'U2' | 'U3' | 'U4' | 'U5'; anchor?: string }
  | { page: 'mindmap'; subjectId: 'cs701' | 'cs702d' | 'cs703a'; unitCode: 'U1' | 'U2' | 'U3' | 'U4' | 'U5' }
  | { page: 'resources' }
  | { page: 'practice'; subjectId?: 'cs701' | 'cs702d' | 'cs703a' | 'all'; unitCode?: 'U1' | 'U2' | 'U3' | 'U4' | 'U5' | 'all' }
  | { page: 'pyq'; subjectId?: 'cs701' | 'cs702d' | 'cs703a' | 'all'; category?: string; anchor?: string }
  | { page: 'bookmarks' }
  | { page: 'progress' };

interface NavbarProps {
  route: AppRoute;
  theme: ThemeMode;
  bookmarkCount: number;
  profile: StudentProfile;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  onToggleTheme: () => void;
  onOpenProfile: () => void;
}

export function Navbar({
  route,
  theme,
  bookmarkCount,
  profile,
  onNavigate,
  onOpenSearch,
  onToggleTheme,
  onOpenProfile,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{
    key: AppRoute['page'];
    label: string;
    icon: typeof Home;
    target: AppRoute;
    badge?: number;
  }> = [
    { key: 'home', label: 'Home', icon: Home, target: { page: 'home' } },
    { key: 'subjects', label: 'Subjects', icon: Compass, target: { page: 'subjects' } },
    { key: 'mindmap', label: 'Mind Maps', icon: Network, target: { page: 'mindmap', subjectId: 'cs701', unitCode: 'U1' } },
    { key: 'resources', label: 'Studio', icon: Layers, target: { page: 'resources' } },
    { key: 'practice', label: 'Practice', icon: Target, target: { page: 'practice', subjectId: 'all', unitCode: 'all' } },
    { key: 'pyq', label: 'PYQ', icon: FileText, target: { page: 'pyq', subjectId: 'all' } },
    {
      key: 'bookmarks',
      label: 'Bookmarks',
      icon: Bookmark,
      target: { page: 'bookmarks' },
      badge: bookmarkCount > 0 ? bookmarkCount : undefined,
    },
    { key: 'progress', label: 'Progress', icon: TrendingUp, target: { page: 'progress' } },
  ];

  const isNavActive = (key: AppRoute['page']) => {
    if (key === 'subjects' && (route.page === 'subject' || route.page === 'unit')) {
      return true;
    }
    return route.page === key;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant glass-surface no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-sm sm:text-base tracking-tight text-light-on-surface leading-none">
              RGPV PrepHub
            </span>
            <span className="text-[11px] font-medium text-light-on-surface-variant leading-tight mt-0.5">
              VII-Sem CSE
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.key);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-light-primary/12 text-light-primary border border-light-primary/30'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-light-secondary text-white tabular-nums">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface-variant hover:text-light-on-surface text-sm transition-colors cursor-pointer"
            aria-label="Global search (Ctrl+K)"
          >
            <Search className="w-4 h-4 text-light-primary" />
            <span className="hidden md:inline text-xs">Search notes &amp; PYQs...</span>
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-light-surface-container text-[10px] font-mono text-light-on-surface-variant border border-light-outline-variant">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-blue-600" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenProfile}
            className="hidden sm:inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface text-xs font-semibold transition-colors cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-white inline-flex items-center justify-center text-[11px] font-bold">
              {profile.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="hidden xl:inline max-w-[110px] truncate">{profile.name}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 py-3 flex flex-col gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.key);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  onNavigate(item.target);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-light-secondary text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              onOpenProfile();
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-light-on-surface hover:bg-light-surface-container cursor-pointer border-t border-light-outline-variant mt-1 pt-2.5"
          >
            <User className="w-4 h-4 text-light-primary" />
            <span>Student Profile · {profile.name}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'unit', subjectId: 'cs701', unitCode: 'U1' });
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-light-primary hover:bg-light-surface-container cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Quick Jump: CS701 Unit 1</span>
          </button>
        </div>
      )}
    </header>
  );
}
