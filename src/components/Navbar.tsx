import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Moon, Bell, Menu, X, GraduationCap, Sparkles, BookOpen,
  Users, Trophy, Settings, LayoutDashboard, LogOut, User, LogIn,
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAuth: () => void;
}

const navItems = [
  { id: 'discover', label: 'Discover', icon: Sparkles },
  { id: 'ai-hub', label: 'AI Hub', icon: GraduationCap },
  { id: 'classroom', label: 'My Courses', icon: BookOpen },
  { id: 'opportunities', label: 'Jobs & Mentors', icon: Users },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
];

export default function Navbar({ activeTab, onTabChange, onOpenAuth }: NavbarProps) {
  const { state, dispatch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = state.notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <button onClick={() => onTabChange('discover')} className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="hidden sm:inline text-lg font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              SkillNova
            </span>
          </button>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                  activeTab === item.id
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {activeTab === item.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenAuth}
            className="relative"
            title={state.authUser ? "Account" : "Sign in"}
          >
            {state.authUser ? (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 text-white text-xs font-bold">
                {state.authUser.email?.charAt(0).toUpperCase() || 'U'}
              </div>
            ) : (
              <LogIn className="h-5 w-5" />
            )}
            <span className="sr-only">{state.authUser ? "Account" : "Sign in"}</span>
          </Button>

          <Button variant="ghost" size="icon" className="relative" onClick={() => {
            setShowNotifications(!showNotifications);
          }}>
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-red-500 text-white">
                {unreadCount}
              </Badge>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
          >
            {state.darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          <div className="hidden sm:flex items-center gap-2 pl-2 border-l">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 text-white text-xs font-bold">
              {state.user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-medium leading-none">{state.user.name}</p>
              <p className="text-[10px] text-muted-foreground">Lvl {state.gamification.level} · {state.gamification.xp} XP</p>
            </div>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Notifications Dropdown */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-4 top-16 w-80 max-w-[calc(100vw-2rem)] rounded-lg border bg-card shadow-lg z-50"
          >
            <div className="flex items-center justify-between p-3 border-b">
              <span className="text-sm font-semibold">Notifications</span>
              {state.notifications.length > 0 && (
                <button
                  onClick={() => dispatch({ type: 'CLEAR_NOTIFICATIONS' })}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto">
              {state.notifications.length === 0 ? (
                <p className="p-4 text-sm text-muted-foreground text-center">No notifications yet</p>
              ) : (
                state.notifications.map(n => (
                  <button
                    key={n.id}
                    onClick={() => dispatch({ type: 'MARK_NOTIFICATION_READ', payload: n.id })}
                    className={cn(
                      'w-full text-left p-3 border-b last:border-0 hover:bg-accent/50 transition-colors',
                      !n.read && 'bg-accent/30'
                    )}
                  >
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-background overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => { onTabChange(item.id); setMobileOpen(false); }}
                    className={cn(
                      'flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all',
                      activeTab === item.id
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'text-muted-foreground hover:bg-accent'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}