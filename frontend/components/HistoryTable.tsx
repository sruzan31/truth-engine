'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import { AnalysisResult } from '@/types';
import { formatDate } from '@/lib/utils';

interface HistoryTableProps {
  scans: AnalysisResult[];
}

export default function HistoryTable({ scans }: HistoryTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRisk, setSelectedRisk] = useState<string>('all');

  // ⚡ Bolt Performance Optimization:
  // 1. Memoized the filtered list so it only recalculates when dependencies change, avoiding unnecessary filtering on re-renders.
  // 2. Extracted `searchTerm.toLowerCase()` outside the loop. Previously, it executed 2*N times during filtering.
  const filteredScans = useMemo(() => {
    const lowerSearchTerm = searchTerm.toLowerCase();

    return scans.filter((scan) => {
      const matchesSearch =
        scan.target.toLowerCase().includes(lowerSearchTerm) ||
        scan.scan_id.toLowerCase().includes(lowerSearchTerm);
      const matchesType = selectedType === 'all' || scan.scan_type === selectedType;
      const matchesRisk = selectedRisk === 'all' || scan.risk_level === selectedRisk;

      return matchesSearch && matchesType && matchesRisk;
    });
  }, [scans, searchTerm, selectedType, selectedRisk]);

  const getRiskBadge = (level: AnalysisResult['risk_level']) => {
    switch (level) {
      case 'low':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-bg-secondary text-text-primary text-[10px] font-mono font-bold uppercase border border-border-primary">
            LOW RISK
          </span>
        );
      case 'medium':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-bg-surface text-text-secondary text-[10px] font-mono font-bold uppercase border border-border-primary">
            MEDIUM RISK
          </span>
        );
      case 'high':
      case 'critical':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-bg-surface text-text-muted text-[10px] font-mono font-bold uppercase border border-border-primary">
            HIGH THREAT
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-bg-surface text-text-muted text-[10px] font-mono font-bold uppercase border border-border-primary">
            UNKNOWN
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-bg-secondary border border-border-primary transition-colors duration-200">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by URL, file name, or Scan ID..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-bg-card border border-border-primary text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-text-primary transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-1.5 rounded-full bg-bg-card border border-border-primary text-xs font-mono text-text-primary focus:outline-none cursor-pointer"
          >
            <option value="all">ALL TYPES</option>
            <option value="url">WEBSITE</option>
            <option value="email">EMAIL</option>
            <option value="text">TEXT</option>
            <option value="image">IMAGE</option>
            <option value="pdf">PDF</option>
          </select>

          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="px-3 py-1.5 rounded-full bg-bg-card border border-border-primary text-xs font-mono text-text-primary focus:outline-none cursor-pointer"
          >
            <option value="all">ALL RISKS</option>
            <option value="low">LOW RISK</option>
            <option value="medium">MEDIUM</option>
            <option value="high">HIGH / CRITICAL</option>
          </select>
        </div>
      </div>

      {/* Enterprise Sticky Table Container */}
      <div className="truth-card overflow-hidden bg-bg-card border border-border-primary rounded-2xl shadow-xs transition-colors duration-200">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-bg-secondary border-b border-border-primary z-10">
              <tr>
                <th className="px-5 py-3.5 text-[11px] font-mono font-semibold text-text-muted uppercase">
                  Scan ID & Target
                </th>
                <th className="px-5 py-3.5 text-[11px] font-mono font-semibold text-text-muted uppercase">
                  Type
                </th>
                <th className="px-5 py-3.5 text-[11px] font-mono font-semibold text-text-muted uppercase">
                  Trust Score
                </th>
                <th className="px-5 py-3.5 text-[11px] font-mono font-semibold text-text-muted uppercase">
                  Risk Assessment
                </th>
                <th className="px-5 py-3.5 text-[11px] font-mono font-semibold text-text-muted uppercase">
                  Timestamp
                </th>
                <th className="px-5 py-3.5 text-[11px] font-mono font-semibold text-text-muted uppercase text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-primary">
              {filteredScans.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-xs text-text-muted">
                    No security scans match your filter query.
                  </td>
                </tr>
              ) : (
                filteredScans.map((scan, idx) => (
                  <tr
                    key={scan.scan_id}
                    className={`transition-colors hover:bg-bg-secondary ${
                      idx % 2 === 0 ? 'bg-bg-card' : 'bg-bg-surface/50'
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="space-y-0.5 max-w-xs">
                        <span className="text-[10px] font-mono text-text-muted">
                          {scan.scan_id}
                        </span>
                        <p className="text-xs font-semibold text-text-primary font-mono truncate">
                          {scan.target}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 rounded bg-bg-surface border border-border-primary font-mono text-[10px] font-bold text-text-primary uppercase">
                        {scan.scan_type}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`font-mono text-sm font-bold ${
                          scan.trust_score > 80
                            ? 'text-text-primary'
                            : scan.trust_score > 50
                            ? 'text-text-secondary'
                            : 'text-text-muted'
                        }`}
                      >
                        {scan.trust_score}/100
                      </span>
                    </td>

                    <td className="px-5 py-4">{getRiskBadge(scan.risk_level)}</td>

                    <td className="px-5 py-4 text-xs font-mono text-text-secondary">
                      {formatDate(scan.created_at)}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/results/${scan.scan_id}`}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-text-primary hover:opacity-90 text-bg-primary text-[11px] font-medium transition-all cursor-pointer"
                      >
                        <span>Report</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
