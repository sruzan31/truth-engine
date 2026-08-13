'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Info,
  ChevronDown,
} from 'lucide-react';
import { EvidenceItem } from '@/types';

interface EvidencePanelProps {
  evidence: EvidenceItem[];
}

export default function EvidencePanel({ evidence }: EvidencePanelProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const getStatusIcon = (status: EvidenceItem['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-text-primary stroke-[2]" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-text-secondary stroke-[2]" />;
      case 'danger':
        return <XCircle className="w-4 h-4 text-text-muted stroke-[2]" />;
      default:
        return <Info className="w-4 h-4 text-text-secondary stroke-[2]" />;
    }
  };

  const getStatusBadge = (status: EvidenceItem['status']) => {
    switch (status) {
      case 'success':
        return (
          <span className="px-2 py-0.5 rounded-full bg-bg-secondary text-text-primary text-[10px] font-mono font-bold uppercase border border-border-primary">
            VERIFIED SAFE
          </span>
        );
      case 'warning':
        return (
          <span className="px-2 py-0.5 rounded-full bg-bg-surface text-text-secondary text-[10px] font-mono font-bold uppercase border border-border-primary">
            SUSPICIOUS
          </span>
        );
      case 'danger':
        return (
          <span className="px-2 py-0.5 rounded-full bg-bg-surface text-text-muted text-[10px] font-mono font-bold uppercase border border-border-primary">
            HIGH THREAT
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full bg-bg-surface text-text-muted text-[10px] font-mono font-bold uppercase border border-border-primary">
            INFORMATIONAL
          </span>
        );
    }
  };

  return (
    <div className="truth-card p-6 sm:p-8 bg-bg-card border border-border-primary rounded-2xl shadow-xs space-y-6 transition-colors duration-200">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-border-primary pb-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary uppercase font-mono tracking-wider">
            Evidence & Inspection Telemetry
          </h3>
          <p className="text-xs text-text-secondary">
            Multi-layered deterministic check results
          </p>
        </div>
        <span className="text-xs font-mono text-text-muted">
          {evidence.length} CHECKS EVALUATED
        </span>
      </div>

      {/* Findings List */}
      <div className="space-y-3">
        {evidence.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-xl border border-border-primary bg-bg-card overflow-hidden transition-all hover:border-border-hover"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={`evidence-panel-${idx}`}
                className="w-full p-4 flex items-center justify-between text-left bg-bg-surface hover:bg-bg-secondary transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  {getStatusIcon(item.status)}
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-text-muted uppercase block">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-text-primary truncate">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {getStatusBadge(item.status)}
                  <ChevronDown
                    className={`w-4 h-4 text-text-muted transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    id={`evidence-panel-${idx}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 border-t border-border-primary bg-bg-card space-y-3 text-xs"
                  >
                    <p className="text-text-secondary leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2 border-t border-bg-secondary flex items-center justify-between text-[11px] font-mono text-text-muted">
                      <span>WEIGHT IMPACT: {item.weight}%</span>
                      <span>SCORE: {item.score}/100</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
