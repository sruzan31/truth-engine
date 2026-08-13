'use client';

import React from 'react';
import {
  Globe,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

export default function DashboardPreview() {

  return (
    <div className="truth-card overflow-hidden bg-bg-card border border-border-primary shadow-xs rounded-2xl w-full transition-colors duration-200">
      {/* Top Window Bar */}
      <div className="bg-bg-secondary border-b border-border-primary px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-border-primary" />
          <div className="w-2.5 h-2.5 rounded-full bg-border-primary" />
          <div className="w-2.5 h-2.5 rounded-full bg-border-primary" />
          <span className="text-[11px] font-mono font-medium text-text-secondary ml-2">
            truth-engine // live-telemetry.console
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-bg-surface border border-border-primary text-[10px] font-medium text-text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-text-primary animate-pulse" />
            LIVE MONITORING
          </span>
        </div>
      </div>

      {/* Main Console Content */}
      <div className="p-5 sm:p-6 space-y-5 bg-bg-card">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-bg-surface border border-border-primary space-y-1">
            <span className="text-[10px] font-mono font-semibold text-text-secondary uppercase">
              Trust Score
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-text-primary">
                96.4
              </span>
              <span className="text-[10px] font-medium text-text-primary">
                +1.2%
              </span>
            </div>
            <p className="text-[10px] text-text-muted">Verified safe status</p>
          </div>

          <div className="p-3.5 rounded-xl bg-bg-surface border border-border-primary space-y-1">
            <span className="text-[10px] font-mono font-semibold text-text-secondary uppercase">
              Threat Vector
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold tracking-tight text-text-primary">
                0
              </span>
              <span className="text-[10px] font-medium text-text-secondary">
                active
              </span>
            </div>
            <p className="text-[10px] text-text-muted">Phishing / Malware zero</p>
          </div>

          <div className="p-3.5 rounded-xl bg-bg-surface border border-border-primary space-y-1">
            <span className="text-[10px] font-mono font-semibold text-text-secondary uppercase">
              Confidence
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold tracking-tight text-text-primary">
                99.8%
              </span>
            </div>
            <p className="text-[10px] text-text-muted">Gemini + Forensic validation</p>
          </div>
        </div>

        {/* Center Live Inspector Card */}
        <div className="p-4 rounded-xl border border-border-primary bg-bg-card space-y-3">
          <div className="flex items-center justify-between border-b border-border-primary pb-3">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-text-primary stroke-[2]" />
              <span className="text-xs font-mono font-semibold text-text-primary">
                https://verify.enterprise-node.io/checkout
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-bg-secondary border border-border-primary text-[10px] font-mono text-text-primary font-semibold">
              PASSED (LOW RISK)
            </span>
          </div>

          {/* Breakdown checklist */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between text-text-secondary py-1 border-b border-border-primary">
              <span className="flex items-center gap-2 font-medium text-text-primary">
                <CheckCircle2 className="w-3.5 h-3.5 text-text-primary" /> SSL & Domain Age Integrity
              </span>
              <span className="font-mono text-[11px] text-text-primary">100/100</span>
            </div>
            <div className="flex items-center justify-between text-text-secondary py-1 border-b border-border-primary">
              <span className="flex items-center gap-2 font-medium text-text-primary">
                <CheckCircle2 className="w-3.5 h-3.5 text-text-primary" /> Content AI Synthetics Fingerprint
              </span>
              <span className="font-mono text-[11px] text-text-primary">No AI Anomaly</span>
            </div>
            <div className="flex items-center justify-between text-text-secondary py-1">
              <span className="flex items-center gap-2 font-medium text-text-primary">
                <CheckCircle2 className="w-3.5 h-3.5 text-text-primary" /> VirusTotal & Reputation DB
              </span>
              <span className="font-mono text-[11px] text-text-primary">0 Blacklists</span>
            </div>
          </div>
        </div>

        {/* Live Feed Rows */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-text-muted px-1">
            <span>RECENT VERIFICATION STREAM</span>
            <span>LATENCY: 14ms</span>
          </div>

          <div className="space-y-1.5">
            {[
              { type: 'PDF', target: 'Q3_Financial_Statement_Signed.pdf', score: 99 },
              { type: 'EMAIL', target: 'security-alert@internal-corp.net', score: 24 },
              { type: 'IMAGE', target: 'CEO_Statement_Press_Photo.png', score: 92 },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-lg bg-bg-surface border border-border-primary text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 rounded bg-bg-secondary border border-border-primary font-mono text-[9px] font-bold text-text-primary">
                    {item.type}
                  </span>
                  <span className="font-mono text-text-primary truncate max-w-[180px] sm:max-w-[220px]">
                    {item.target}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono font-semibold text-[11px] text-text-primary">
                    {item.score}/100
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
