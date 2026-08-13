'use client';

import React, { useState, useEffect } from 'react';
import { History, ShieldAlert, Download } from 'lucide-react';
import HistoryTable from '@/components/HistoryTable';
import Skeleton from '@/components/Skeleton';
import apiService from '@/services/api';
import { AnalysisResult } from '@/types';

export default function HistoryPage() {
  const [scans, setScans] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiService.getHistory(null);
        setScans(data);
      } catch (err: unknown) {
        console.error(err);
        setError('Failed to fetch historical security scan records.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="space-y-8 py-6">
      <div className="rounded-[32px] border border-border-primary bg-bg-card p-8 shadow-xs transition-colors duration-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-primary bg-bg-surface px-4 py-2 text-xs uppercase tracking-[0.32em] text-text-primary">
              <History className="h-4 w-4 text-text-primary" />
              Audit Archive
            </div>
            <div>
              <h1 className="text-4xl font-semibold text-text-primary">Security Audit Archive</h1>
              <p className="mt-2 text-sm leading-7 text-text-secondary">
                Immutable evidence of every verification scan, available for compliance reporting and investigation.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(scans, null, 2));
              const downloadAnchor = document.createElement('a');
              downloadAnchor.setAttribute('href', dataStr);
              downloadAnchor.setAttribute('download', 'truth_engine_audit_log.json');
              document.body.appendChild(downloadAnchor);
              downloadAnchor.click();
              downloadAnchor.remove();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-text-primary px-4 py-3 text-sm font-semibold text-bg-primary transition hover:opacity-90 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Export Audit Log
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-[28px] border border-border-primary bg-bg-surface p-4 text-sm text-text-primary shadow-xs">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-text-primary" />
            <span>{error}</span>
          </div>
        </div>
      ) : null}

      <div className="rounded-[32px] border border-border-primary bg-bg-card p-6 shadow-xs transition-colors duration-200">
        {loading ? <Skeleton className="h-96 w-full rounded-[28px]" /> : <HistoryTable scans={scans} />}
      </div>
    </div>
  );
}
