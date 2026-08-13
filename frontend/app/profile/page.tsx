'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ShieldCheck, CalendarDays, ArrowLeft, User } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();

  return (
    <div className="space-y-10 py-8">
      <button
        type="button"
        onClick={() => router.push('/dashboard')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition hover:text-text-primary cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to dashboard
      </button>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-[32px] border border-border-primary bg-bg-card p-8 shadow-xs transition-colors duration-200"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 rounded-[28px] border border-border-primary bg-bg-surface p-8 text-center shadow-xs transition-colors duration-200">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-bg-secondary border-2 border-border-primary text-text-primary">
                <User className="h-12 w-12" />
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-text-primary">Truth Engine Security Console</h1>
                <p className="mt-2 text-sm text-text-muted">Direct Access Mode Active</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-border-primary bg-bg-surface p-6 shadow-xs transition-colors duration-200">
                <div className="flex items-center gap-3 text-text-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-text-muted">Security Status</p>
                    <p className="mt-2 text-sm font-semibold text-text-primary">Active Protection</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[28px] border border-border-primary bg-bg-surface p-6 shadow-xs transition-colors duration-200">
                <div className="flex items-center gap-3 text-text-primary">
                  <CalendarDays className="h-5 w-5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-text-muted">Platform Mode</p>
                    <p className="mt-2 text-sm font-semibold text-text-primary">Zero-Dependency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-border-primary bg-bg-surface p-8 shadow-xs transition-colors duration-200">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-text-muted">Account posture</p>
              <h2 className="text-2xl font-semibold text-text-primary font-mono">Direct Analytics Access</h2>
              <p className="text-sm leading-6 text-text-secondary">
                Truth Engine delivers real-time verification scans across URLs, emails, documents, images, and voice inputs with maximum speed and zero third-party auth requirements.
              </p>
              <div className="rounded-[24px] border border-border-primary bg-bg-card p-4 text-sm text-text-secondary">
                <p className="font-semibold text-text-primary">Session Security</p>
                <p className="mt-2">All analyses run in a direct, privacy-preserving session.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
