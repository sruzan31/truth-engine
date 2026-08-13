'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Cpu,
  Globe,
  Mail,
  Image as ImageIcon,
  FileText,
  QrCode,
  Mic,
  Monitor,
  Eye,
  Lock,
  Zap,
  Layers,
} from 'lucide-react';
import DashboardPreview from '@/components/DashboardPreview';

const featureCards = [
  {
    title: 'Trust Score',
    subtitle: 'Unified Confidence',
    desc: 'A single 0-100 trust metric built from cryptographic, behavioral, and synthetic signals.',
    icon: Shield,
  },
  {
    title: 'Explainability',
    subtitle: 'Transparent AI Reasoning',
    desc: 'Every verdict includes evidence chains, risk weights, and remediation context.',
    icon: Eye,
  },
  {
    title: 'Threat Intelligence',
    subtitle: 'Global Signal Fusion',
    desc: 'VirusTotal, Safe Browsing, WHOIS, and reputation intelligence fused into one verdict.',
    icon: Globe,
  },
  {
    title: 'Deepfake Forensics',
    subtitle: 'Media & Document Audit',
    desc: 'Detects synthetic imagery, manipulated PDFs, QR tampering, and cloned audio.',
    icon: Cpu,
  },
  {
    title: 'Zero Data Risk',
    subtitle: 'Ephemeral Analysis',
    desc: 'Uploaded assets are analyzed and discarded, preserving your privacy and compliance.',
    icon: Lock,
  },
  {
    title: 'Instant Verdicts',
    subtitle: 'Actionable Insight',
    desc: 'Enterprise-grade analysis delivered in seconds with a polished digital workflow.',
    icon: Zap,
  },
];

const supportCards = [
  { label: 'Website', desc: 'URL & phishing detection', icon: Globe },
  { label: 'Email', desc: 'Header & content risk analysis', icon: Mail },
  { label: 'Screenshot', desc: 'Visual brand impersonation', icon: Monitor },
  { label: 'Image', desc: 'Deepfake & EXIF forensics', icon: ImageIcon },
  { label: 'PDF', desc: 'Document tampering & payload scan', icon: FileText },
  { label: 'QR Code', desc: 'Payload resolution & redirect analytics', icon: QrCode },
  { label: 'Text', desc: 'AI synthetics and prompt injection', icon: Layers },
  { label: 'Voice', desc: 'Acoustic cloning and authenticity', icon: Mic },
];

export default function LandingPage() {
  return (
    <div className="space-y-24 pb-12">
      <section className="relative overflow-hidden rounded-[36px] border border-border-primary bg-bg-card p-8 shadow-xs md:p-12 transition-colors duration-200">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72" style={{ background: 'var(--bg-glow)' }} />

        <div className="relative grid gap-12 lg:grid-cols-[6fr_5fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-border-primary bg-bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.36em] text-text-primary">
              <Shield className="h-4 w-4 text-text-primary" />
              Enterprise Trust Platform
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-bold tracking-[-0.03em] text-text-primary sm:text-6xl">
                Know What <span className="text-text-primary underline underline-offset-8 decoration-wavy decoration-text-muted">To Trust.</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl">
                AI-powered digital trust intelligence for websites, emails, documents, images, QR codes, and audio with explainable, enterprise-grade analysis.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 pt-2">
              <Link
                href="/analyze"
                className="inline-flex items-center justify-center rounded-full bg-text-primary px-8 py-4 text-sm font-semibold text-bg-primary transition duration-200 hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 cursor-pointer"
              >
                Start Analyzing
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-border-primary bg-bg-surface px-8 py-4 text-sm font-semibold text-text-primary transition duration-200 hover:bg-bg-secondary hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                Learn More
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 text-xs text-text-muted">
              <div className="rounded-[20px] border border-border-primary bg-bg-surface px-4 py-4">
                <p className="font-semibold text-text-primary">99.8%</p>
                <p className="mt-1">Detection precision</p>
              </div>
              <div className="rounded-[20px] border border-border-primary bg-bg-surface px-4 py-4">
                <p className="font-semibold text-text-primary">56ms</p>
                <p className="mt-1">Verdict latency</p>
              </div>
              <div className="rounded-[20px] border border-border-primary bg-bg-surface px-4 py-4">
                <p className="font-semibold text-text-primary">Zero-Trust</p>
                <p className="mt-1">Data handling</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs"
          >
            <DashboardPreview />
          </motion.div>
        </div>
      </section>

      <section className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-text-muted">
            TIMELESS TRUST
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            A premium AI security platform for every digital verification workflow.
          </h2>
          <p className="max-w-2xl text-base leading-8 text-text-secondary">
            Truth Engine is designed for security teams, risk operators, and intelligence leaders who need instant, explainable verdicts on complex digital content.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-[28px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-bg-surface border border-border-primary text-text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
                  {feature.subtitle}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-text-primary">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="space-y-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-muted">
              SUPPORTED VECTORS
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Comprehensive coverage for every content type.
            </h2>
            <p className="max-w-xl text-base leading-8 text-text-secondary">
              Detect phishing, synthetic media, manipulated documents, malicious QR payloads, and suspicious audio with one unified engine.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {supportCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="rounded-[28px] border border-border-primary bg-bg-card p-5 transition-colors duration-200"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-bg-surface border border-border-primary text-text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-text-primary">{item.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-[36px] border border-border-primary bg-bg-card p-10 shadow-xs transition-colors duration-200">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr] items-center">
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-text-muted">
              TRUST DEMO
            </span>
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              See how a suspicious site becomes trusted after analysis.
            </h2>
            <p className="max-w-xl text-base leading-8 text-text-secondary">
              The Trust Engine visualizes risk reduction through layered checks and verdict confidence, so teams can act faster with assurance.
            </p>
          </div>
          <div className="rounded-[28px] border border-border-primary bg-bg-surface p-6">
            <div className="rounded-[24px] border border-border-primary bg-bg-secondary p-5">
              <div className="flex items-center justify-between text-xs text-text-muted">
                <span>ANALYSIS STREAM</span>
                <span>100% INTEGRITY</span>
              </div>
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-text-primary">
                    <span>Target</span>
                    <span className="text-text-primary font-mono font-semibold">enterprise-login.app</span>
                  </div>
                  <div className="h-2 rounded-full bg-border-primary">
                    <div className="h-full w-[78%] rounded-full bg-text-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-text-primary">
                    <span>Trust Score</span>
                    <span className="text-text-primary font-semibold font-mono">94</span>
                  </div>
                  <div className="h-2 rounded-full bg-border-primary">
                    <div className="h-full w-[94%] rounded-full bg-text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
