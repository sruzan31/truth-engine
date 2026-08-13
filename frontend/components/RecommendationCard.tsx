'use client';

import React from 'react';
import { Download, Share2, CheckCircle2, AlertOctagon } from 'lucide-react';

interface RecommendationCardProps {
  reasoning: string;
  recommendation: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  onDownloadPdf?: () => void;
}

export default function RecommendationCard({
  reasoning,
  recommendation,
  riskLevel,
  onDownloadPdf,
}: RecommendationCardProps) {
  const isHighRisk = riskLevel === 'high' || riskLevel === 'critical';

  return (
    <div className="truth-card p-6 sm:p-8 bg-bg-card border border-border-primary rounded-2xl shadow-xs space-y-6 transition-colors duration-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-primary pb-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary uppercase font-mono tracking-wider">
            AI Synthesis & Remediation
          </h3>
          <p className="text-xs text-text-secondary">
            Actionable intelligence & threat containment
          </p>
        </div>
      </div>

      {/* Reasoning Section */}
      <div className="space-y-2">
        <label className="block text-xs font-mono font-semibold text-text-primary uppercase tracking-wider">
          Analytical Reasoning
        </label>
        <p className="text-xs text-text-primary leading-relaxed p-4 rounded-xl bg-bg-surface border border-border-primary">
          {reasoning}
        </p>
      </div>

      {/* Recommendation Box */}
      <div className="space-y-2">
        <label className="block text-xs font-mono font-semibold text-text-primary uppercase tracking-wider">
          Recommended Action
        </label>
        <div
          className={`p-4 rounded-xl border space-y-2 ${
            isHighRisk
              ? 'bg-bg-surface border-border-primary text-text-muted'
              : 'bg-bg-secondary border-border-primary text-text-primary'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-xs">
            {isHighRisk ? (
              <AlertOctagon className="w-4 h-4 text-text-muted" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-text-primary" />
            )}
            <span>{isHighRisk ? 'Immediate Quarantine Advised' : 'Safe to Proceed'}</span>
          </div>
          <p className="text-xs leading-relaxed opacity-90">{recommendation}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border-primary">
        <button
          onClick={onDownloadPdf}
          type="button"
          className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-text-primary hover:opacity-90 text-bg-primary text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Security Report PDF</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(window.location.href);
              alert('Report link copied to clipboard.');
            }
          }}
          className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-bg-surface border border-border-primary hover:bg-bg-secondary text-text-primary text-xs font-medium flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Audit Findings</span>
        </button>
      </div>
    </div>
  );
}
