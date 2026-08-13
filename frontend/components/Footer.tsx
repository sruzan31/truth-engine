'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border-primary bg-bg-secondary text-text-secondary py-16 transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-12">
        <div className="grid gap-10 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-bg-surface border border-border-primary text-text-primary">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Truth Engine</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-text-muted">Digital Trust Platform</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-7 text-text-secondary">
              A premium AI digital trust platform for enterprises that demand clarity, speed, and zero-compromise security.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-primary bg-bg-surface px-4 py-2 text-xs text-text-primary">
              <span className="h-2 w-2 rounded-full bg-text-primary animate-pulse" />
              Threat detection clusters operational
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-text-muted pb-3">Product</p>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <Link href="/analyze" className="transition hover:text-text-primary">
                  Verify Console
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition hover:text-text-primary">
                  Security Dashboard
                </Link>
              </li>
              <li>
                <Link href="/history" className="transition hover:text-text-primary">
                  Scan Archive
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-text-primary">
                  Methodology
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-text-muted pb-3">Threat Vectors</p>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="transition hover:text-text-primary">Website & Phishing</li>
              <li className="transition hover:text-text-primary">Deepfake Image Forensics</li>
              <li className="transition hover:text-text-primary">PDF Threat Inspection</li>
              <li className="transition hover:text-text-primary">QR Payload Analysis</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-text-muted pb-3">Legal</p>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <Link href="/privacy" className="transition hover:text-text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-text-primary">
                  Terms of Service
                </Link>
              </li>
              <li className="transition hover:text-text-primary flex items-center gap-1">
                API docs <ArrowUpRight className="h-3 w-3" />
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border-primary pt-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Truth Engine Inc. All rights reserved.</p>
          <p>Secure analysis with Google auth and FastAPI-backed trust signal orchestration.</p>
        </div>
      </div>
    </footer>
  );
}
