'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowRight, Shield } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen overflow-hidden bg-bg-primary text-text-primary transition-colors duration-200">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'var(--bg-glow)' }} />
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-xl rounded-[34px] border border-border-primary bg-bg-card p-10 shadow-xs transition-colors duration-200"
        >
          <div className="space-y-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-bg-surface border border-border-primary text-text-primary shadow-xs">
              <Shield className="h-6 w-6 text-text-primary" />
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-text-muted">Truth Engine</p>
              <h1 className="text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
                Secure your digital world.
              </h1>
              <p className="mx-auto max-w-xl text-sm leading-7 text-text-secondary">
                Access the premium AI trust analysis platform backed by FastAPI. Direct access mode is enabled.
              </p>
            </div>
          </div>

          <motion.div
            whileHover={{ y: -4 }}
            className="mt-10 rounded-[28px] border border-border-primary bg-bg-surface p-7 shadow-xs transition-colors duration-200"
          >
            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="inline-flex w-full items-center justify-center gap-3 rounded-3xl bg-text-primary px-6 py-4 text-sm font-semibold text-bg-primary transition duration-300 hover:opacity-90 focus:outline-none cursor-pointer"
            >
              <span>Enter Security Dashboard</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <div className="mt-6 rounded-[24px] border border-border-primary bg-bg-secondary p-4 text-left text-sm text-text-secondary">
              <p className="font-semibold text-text-primary">Privacy first.</p>
              <p className="mt-2 text-text-muted">
                Truth Engine processes your verification scans securely without storing sensitive authentication credentials.
              </p>
            </div>

            <div className="mt-8 grid gap-3 text-xs text-text-muted sm:grid-cols-2">
              <a href="/privacy" className="transition hover:text-text-primary">
                Privacy Policy
              </a>
              <a href="/terms" className="transition hover:text-text-primary">
                Terms of Service
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
