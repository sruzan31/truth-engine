'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertCircle, ArrowLeft } from 'lucide-react';
import UploadCard from '@/components/UploadCard';
import ProgressTimeline from '@/components/ProgressTimeline';
import { AnalysisResult } from '@/types';

export default function AnalyzePage() {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleStart = () => {
    setErrorMsg(null);
    setIsAnalyzing(true);
  };

  const handleSuccess = (result: AnalysisResult) => {
    setAnalysisResult(result);
  };

  const handleProgressComplete = () => {
    if (analysisResult) {
      router.push(`/results/${analysisResult.scan_id}`);
    }
  };

  const handleError = (msg: string) => {
    setIsAnalyzing(false);
    setErrorMsg(msg);
  };

  return (
    <div className="space-y-10 py-6">
      <div className="max-w-5xl mx-auto space-y-6 rounded-[32px] border border-border-primary bg-bg-card p-8 shadow-xs transition-colors duration-200">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-primary bg-bg-surface px-4 py-2 text-xs uppercase tracking-[0.32em] text-text-primary">
              <Shield className="h-4 w-4 text-text-primary" />
              Verify Console
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                Verify Digital Authenticity.
              </h1>
              <p className="max-w-3xl text-sm leading-7 text-text-secondary">
                Select a content vector and launch a unified verification scan with explainable security results.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="inline-flex items-center gap-2 rounded-full border border-border-primary bg-bg-surface px-4 py-3 text-sm font-semibold text-text-primary transition hover:bg-bg-secondary cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </button>
        </div>
      </div>

      {errorMsg ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-5xl rounded-[28px] border border-border-primary bg-bg-surface p-4 text-sm text-text-primary shadow-xs"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-text-primary" />
              <span>{errorMsg}</span>
            </div>
            <button onClick={() => setErrorMsg(null)} className="text-xs uppercase tracking-[0.25em] text-text-secondary hover:text-text-primary cursor-pointer">
              Dismiss
            </button>
          </div>
        </motion.div>
      ) : null}

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-border-primary bg-bg-card p-8 shadow-xs transition-colors duration-200">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-text-muted">Analysis Workflow</p>
                <h2 className="mt-3 text-2xl font-semibold text-text-primary font-mono">Upload, analyze, and secure.</h2>
              </div>
              <span className="rounded-full bg-bg-surface border border-border-primary px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-text-muted">
                Direct Session
              </span>
            </div>
            <p className="text-sm leading-7 text-text-secondary">
              Truth Engine supports website URLs, email content, files, screenshots, QR codes, and voice media in one platform.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                'Continuous verification insights',
                'Zero-retention privacy mode',
                'AI explainability and threat evidence',
                'Fast verdicts for enterprise workflows',
              ].map((item, index) => (
                <div key={index} className="rounded-3xl border border-border-primary bg-bg-surface p-4 text-sm text-text-secondary">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
          <div className="rounded-[28px] border border-border-primary bg-bg-secondary p-5">
            {!isAnalyzing ? (
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-text-secondary">Ready to begin</p>
                <h3 className="text-xl font-semibold text-text-primary">Start a new trust analysis</h3>
                <p className="text-sm leading-6 text-text-secondary">
                  Upload or paste content and watch the verification pipeline activate with evidence-driven risk scoring.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-text-secondary">Analysis in progress</p>
                <h3 className="text-xl font-semibold text-text-primary">Processing your verification request</h3>
                <p className="text-sm leading-6 text-text-secondary">
                  The Trust Engine is running multi-stage checks; the report will appear automatically when complete.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl">
        <AnimatePresence mode="wait">
          {!isAnalyzing ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <UploadCard
                onAnalysisStart={handleStart}
                onAnalysisSuccess={handleSuccess}
                onError={handleError}
                userId={null}
              />
            </motion.div>
          ) : (
            <motion.div
              key="progress"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProgressTimeline
                onComplete={handleProgressComplete}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
