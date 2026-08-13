'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import TrustGauge from '@/components/TrustGauge';
import EvidencePanel from '@/components/EvidencePanel';
import RecommendationCard from '@/components/RecommendationCard';
import RiskTimeline from '@/components/RiskTimeline';
import Skeleton from '@/components/Skeleton';
import apiService from '@/services/api';
import { AnalysisResult } from '@/types';
import { formatDate } from '@/lib/utils';

interface ResultsPageProps {
  params: Promise<{ id: string }>;
}

export default function ResultsPage({ params }: ResultsPageProps) {
  const resolvedParams = use(params);
  const scanId = resolvedParams.id;

  const [scan, setScan] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        const report = await apiService.getScanResult(scanId);
        setScan(report);
      } catch (err: unknown) {
        console.error(err);
        setError('Failed to load security scan report. Record may have expired.');
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [scanId]);

  const handleDownloadPdf = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 py-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-6 w-48" />
        </div>
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className="py-20 flex items-center justify-center">
        <div className="rounded-[32px] border border-border-primary bg-bg-card p-8 text-center shadow-xs max-w-md w-full space-y-4 transition-colors duration-200">
          <AlertCircle className="mx-auto h-10 w-10 text-text-primary animate-pulse" />
          <h3 className="text-2xl font-semibold text-text-primary">Report Not Available</h3>
          <p className="text-sm text-text-secondary leading-relaxed">{error || 'Scan record not found.'}</p>
          <Link
            href="/analyze"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-bg-surface border border-border-primary px-5 py-3 text-sm font-semibold text-text-primary transition hover:bg-bg-secondary cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Console
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-6 print:p-0 print:bg-white">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] items-start">
        <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Console
          </Link>
          <div className="mt-6 space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-text-muted">Enterprise Trust Audit</span>
            <h1 className="text-3xl font-semibold text-text-primary">Security scan report</h1>
            <p className="max-w-3xl text-sm leading-7 text-text-secondary">
              A detailed verdict for {scan.target} with risk levels, evidence findings, and recommended remediation steps.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[28px] border border-border-primary bg-bg-card p-5 text-sm text-text-secondary shadow-xs transition-colors duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.32em] text-text-muted">Scan reference</span>
              <button
                onClick={handleDownloadPdf}
                className="rounded-full bg-text-primary px-3 py-2 text-xs font-semibold text-bg-primary transition hover:opacity-90 cursor-pointer"
              >
                Print report
              </button>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-text-secondary">
                <span>ID</span>
                <span className="font-semibold text-text-primary font-mono truncate">{scan.scan_id}</span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span>Date</span>
                <span className="font-mono">{formatDate(scan.created_at)}</span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span>Vector</span>
                <span className="capitalize font-semibold text-text-primary">{scan.scan_type}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
            <TrustGauge
              score={scan.trust_score}
              riskLevel={scan.risk_level}
              confidence={scan.confidence_score}
            />
          </div>
          <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
            <RiskTimeline />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
            <RecommendationCard
              reasoning={scan.reasoning}
              recommendation={scan.recommendation}
              riskLevel={scan.risk_level}
              onDownloadPdf={handleDownloadPdf}
            />
          </div>
          <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
            <EvidencePanel evidence={scan.evidence} />
          </div>
        </div>
      </div>
    </div>
  );
}
