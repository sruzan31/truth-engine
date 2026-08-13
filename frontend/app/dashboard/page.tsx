'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  ArrowUpRight,
  History,
  AlertTriangle,
} from 'lucide-react';
import HistoryTable from '@/components/HistoryTable';
import Skeleton from '@/components/Skeleton';
import apiService from '@/services/api';
import { DashboardStats, AnalysisResult } from '@/types';

interface ErrorInfo {
  message: string;
  status?: number;
  detail?: string;
}

const getErrorMessage = (error: ErrorInfo): { title: string; description: string } => {
  if (error.status === undefined) {
    return {
      title: 'Connection Failure',
      description: 'Unable to connect to the Truth Engine backend. Please check if the server is running.',
    };
  }
  switch (error.status) {
    case 404:
      return {
        title: 'API Endpoint Not Found',
        description: 'The requested API endpoint was not found on the server (HTTP 404).',
      };
    case 401:
    case 403:
      return {
        title: 'Access Denied',
        description: 'You do not have permission to access this resource (HTTP ' + error.status + ').',
      };
    case 422:
      return {
        title: 'Invalid Request',
        description: 'The request contained invalid data or parameters (HTTP 422). ' + (error.detail || ''),
      };
    case 429:
      return {
        title: 'Rate Limit Exceeded',
        description: 'Too many requests. Please try again later (HTTP 429).',
      };
    case 500:
      return {
        title: 'Internal Server Error',
        description: 'The Truth Engine backend encountered an internal server error (HTTP 500).',
      };
    default:
      if (error.status >= 500) {
        return {
          title: 'Server Error',
          description: `The server responded with an error (HTTP ${error.status}).`,
        };
      }
      return {
        title: 'API Error',
        description: error.message || `An unexpected error occurred (HTTP ${error.status}).`,
      };
  }
};

const isRetryableError = (status?: number): boolean => {
  return status === undefined || (status >= 500 && status !== 501) || status === 408 || status === 429;
};

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [scans, setScans] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorInfo, setErrorInfo] = useState<ErrorInfo | null>(null);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [triggerCount, setTriggerCount] = useState(0);

  useEffect(() => {
    let active = true;
    let timerId: NodeJS.Timeout | null = null;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setErrorInfo(null);
        const [statsData, historyData] = await Promise.all([
          apiService.getDashboardStats(null),
          apiService.getHistory(null),
        ]);
        if (active) {
          setStats(statsData);
          setScans(historyData);
          setRetryAttempt(0);
        }
      } catch (err: unknown) {
        const apiErr = err as { status?: number; message?: string; detail?: string };
        console.error('Failed to fetch dashboard data:', apiErr);
        if (active) {
          const status = apiErr.status;
          const message = apiErr.message || 'Service temporarily unavailable.';
          const detail = apiErr.detail;
          setErrorInfo({ status, message, detail });

          if (isRetryableError(status) && retryAttempt < 3) {
            const nextAttempt = retryAttempt + 1;
            const delayMs = 2000 * Math.pow(2, retryAttempt);
            console.warn(`Transient error. Retrying in ${delayMs}ms (Attempt ${nextAttempt}/3)...`);
            timerId = setTimeout(() => {
              if (active) {
                setRetryAttempt(nextAttempt);
                setTriggerCount((prev) => prev + 1);
              }
            }, delayMs);
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      active = false;
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [triggerCount]);

  const handleRetry = () => {
    setRetryAttempt(0);
    setTriggerCount((prev) => prev + 1);
  };

  const lowRiskCount = stats?.risk_breakdown.low || 0;
  const threatCount =
    (stats?.risk_breakdown.medium || 0) +
    (stats?.risk_breakdown.high || 0) +
    (stats?.risk_breakdown.critical || 0);
  const safePercentage = stats?.total_scans
    ? Math.round((lowRiskCount / stats.total_scans) * 100)
    : 0;

  return (
    <div className="space-y-8 py-6">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-end">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-primary bg-bg-surface px-4 py-2 text-xs uppercase tracking-[0.25em] text-text-primary shadow-xs">
            <LayoutDashboard className="h-4 w-4 text-text-primary" />
            Security Command Center
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-text-primary">Security & Trust Intelligence</h1>
            <p className="max-w-3xl text-sm leading-7 text-text-secondary">
              Command your security posture with live verification metrics, audit history, and risk insight from every scanned asset.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/analyze"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-text-primary px-5 py-3 text-sm font-semibold text-bg-primary transition hover:opacity-90 cursor-pointer"
          >
            <span>Run Verification Scan</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <div className="rounded-full border border-border-primary bg-bg-surface px-5 py-3 text-sm font-semibold text-text-primary">
            Direct Session Mode
          </div>
        </div>
      </div>

      {errorInfo && (
        <div className="p-6 rounded-2xl bg-bg-card border border-border-primary space-y-4 max-w-xl mx-auto text-center shadow-xs transition-colors duration-200">
          <div className="flex flex-col items-center gap-2">
            <AlertTriangle className="w-8 h-8 text-text-primary" />
            <h3 className="text-base font-bold text-text-primary font-mono">{getErrorMessage(errorInfo).title}</h3>
            <p className="text-xs text-text-secondary max-w-md leading-relaxed">
              {getErrorMessage(errorInfo).description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleRetry}
              disabled={loading}
              className="px-5 py-2.5 rounded-full bg-text-primary text-bg-primary text-xs font-semibold hover:opacity-90 disabled:opacity-50 transition-all shadow-xs cursor-pointer"
            >
              {loading ? 'Connecting...' : 'Retry Connection'}
            </button>
            {retryAttempt < 3 && isRetryableError(errorInfo.status) && (
              <span className="text-[10px] text-text-muted font-mono animate-pulse">
                Retrying automatically (Attempt {retryAttempt + 1}/3)...
              </span>
            )}
          </div>
        </div>
      )}

      {/* Metrics Row */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      ) : stats ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="truth-card p-5 bg-bg-card border border-border-primary rounded-2xl space-y-2 transition-colors duration-200">
            <span className="text-[10px] font-mono font-semibold text-text-muted uppercase">
              Total Inspections
            </span>
            <div className="text-3xl font-extrabold font-mono text-text-primary">
              {stats.total_scans}
            </div>
            <p className="text-[11px] text-text-secondary">Evaluated across all input channels</p>
          </div>

          <div className="truth-card p-5 bg-bg-card border border-border-primary rounded-2xl space-y-2 transition-colors duration-200">
            <span className="text-[10px] font-mono font-semibold text-text-muted uppercase">
              Mean Trust Score
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold font-mono text-text-primary">
                {stats.average_trust_score}
              </span>
              <span className="text-xs font-mono font-semibold text-text-primary">/100</span>
            </div>
            <p className="text-[11px] text-text-secondary">Platform-wide security average</p>
          </div>

          <div className="truth-card p-5 bg-bg-card border border-border-primary rounded-2xl space-y-2 transition-colors duration-200">
            <span className="text-[10px] font-mono font-semibold text-text-muted uppercase">
              Safe Verify Ratio
            </span>
            <div className="text-3xl font-extrabold font-mono text-text-primary">
              {safePercentage}%
            </div>
            <p className="text-[11px] text-text-secondary">{lowRiskCount} authentic items verified</p>
          </div>

          <div className="truth-card p-5 bg-bg-card border border-border-primary rounded-2xl space-y-2 transition-colors duration-200">
            <span className="text-[10px] font-mono font-semibold text-text-muted uppercase">
              Flagged Threats
            </span>
            <div className="text-3xl font-extrabold font-mono text-text-muted">
              {threatCount}
            </div>
            <p className="text-[11px] text-text-secondary">Medium to Critical risk detections</p>
          </div>
        </div>
      ) : null}

      {/* Distribution Charts Section */}
      {stats && stats.total_scans > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Target Channels */}
          <div className="truth-card p-6 bg-bg-card border border-border-primary rounded-2xl space-y-4 transition-colors duration-200">
            <div className="flex items-center justify-between border-b border-border-primary pb-3">
              <h3 className="text-xs font-mono font-bold uppercase text-text-primary">
                Input Vector Distribution
              </h3>
              <span className="text-[10px] font-mono text-text-muted">BY CATEGORY</span>
            </div>

            <div className="space-y-3 pt-2">
              {Object.entries(stats.type_breakdown).map(([type, count]) => {
                const percent = stats.total_scans
                  ? Math.round((count / stats.total_scans) * 100)
                  : 0;
                return (
                  <div key={type} className="space-y-1 text-xs">
                    <div className="flex justify-between font-mono">
                      <span className="text-text-primary font-semibold uppercase">{type}</span>
                      <span className="text-text-secondary">
                        {count} scans ({percent}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-bg-secondary rounded-full overflow-hidden border border-border-primary">
                      <div
                        style={{ width: `${percent}%` }}
                        className="h-full bg-text-primary rounded-full transition-all duration-700"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Risk Level Breakdown */}
          <div className="truth-card p-6 bg-bg-card border border-border-primary rounded-2xl space-y-4 transition-colors duration-200">
            <div className="flex items-center justify-between border-b border-border-primary pb-3">
              <h3 className="text-xs font-mono font-bold uppercase text-text-primary">
                Risk Level Breakdown
              </h3>
              <span className="text-[10px] font-mono text-text-muted">SECURITY CLASSIFICATION</span>
            </div>

            <div className="flex items-end justify-around py-4 h-48">
              {Object.entries(stats.risk_breakdown).map(([risk, count]) => {
                const percent = stats.total_scans
                  ? Math.round((count / stats.total_scans) * 100)
                  : 0;

                const getRiskFill = () => {
                  if (risk === 'low') return 'bg-text-primary';
                  if (risk === 'medium') return 'bg-text-secondary';
                  return 'bg-text-muted';
                };

                return (
                  <div key={risk} className="flex flex-col items-center gap-2">
                    <div className="h-32 w-10 bg-bg-surface rounded-lg border border-border-primary flex flex-col justify-end overflow-hidden">
                      <div
                        style={{ height: `${percent}%` }}
                        className={`w-full ${getRiskFill()} transition-all duration-700`}
                      />
                    </div>
                    <div className="text-center font-mono text-[11px]">
                      <span className="font-bold text-text-primary uppercase block">{risk}</span>
                      <span className="text-text-secondary text-[10px]">{count} ({percent}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* History Table Log */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-text-primary uppercase font-mono tracking-wider flex items-center gap-2">
            <History className="w-4 h-4 text-text-primary" />
            Inspection Audit Log
          </h3>
        </div>

        {loading ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <HistoryTable scans={scans} />
        )}
      </div>
    </div>
  );
}