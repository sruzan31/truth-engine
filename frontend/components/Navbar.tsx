'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Shield,
  Settings,
  ArrowUpRight,
  Search,
  Activity,
  History,
  Info,
  UserCircle,
  Sun,
  Moon,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/', icon: Activity },
  { label: 'Analyze', href: '/analyze', icon: Search },
  { label: 'Dashboard', href: '/dashboard', icon: Shield },
  { label: 'History', href: '/history', icon: History },
  { label: 'About', href: '/about', icon: Info },
];

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const root = document.documentElement;
    const initialTheme = root.classList.contains('dark') ? 'dark' : 'light';
    const timerId = setTimeout(() => {
      setTheme(initialTheme);
    }, 0);
    return () => clearTimeout(timerId);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-primary bg-bg-primary/90 backdrop-blur-xl shadow-xs transition-colors duration-200">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-bg-surface border border-border-primary text-text-primary">
            <Shield className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-text-primary">Truth Engine</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-text-muted">Digital Trust</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border-primary bg-bg-surface/50 px-2 py-1 text-sm text-text-secondary backdrop-blur-md md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 transition-all duration-200 ${
                  isActive
                    ? 'text-text-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-full bg-bg-secondary border border-border-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/analyze"
            className="hidden items-center gap-2 rounded-full border border-border-primary bg-bg-surface px-4 py-2 text-sm font-semibold text-text-primary transition hover:bg-bg-secondary md:inline-flex"
          >
            <ArrowUpRight className="h-4 w-4" />
            Analyze
          </Link>

          <button
            onClick={toggleTheme}
            className="rounded-full border border-border-primary bg-bg-surface p-3 text-text-secondary transition hover:bg-bg-secondary hover:text-text-primary cursor-pointer"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/profile"
            className="rounded-full border border-border-primary bg-bg-surface p-3 text-text-secondary transition hover:bg-bg-secondary hover:text-text-primary"
            title="Profile"
          >
            <UserCircle className="h-4 w-4" />
          </Link>

          <Link
            href="/settings"
            className="rounded-full border border-border-primary bg-bg-surface p-3 text-text-secondary transition hover:bg-bg-secondary hover:text-text-primary"
            title="Settings"
          >
            <Settings className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}

