'use client';

import React, { useState, useEffect } from 'react';
import { Settings, AlertTriangle } from 'lucide-react';
import apiService from '@/services/api';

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

export default function SettingsPage() {
  const [serverStatus, setServerStatus] = useState<{
    status: string;
    mock_mode: {
      gemini: boolean;
      virustotal: boolean;
      safebrowsing: boolean;
      mongodb: boolean;
    };
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [cleared, setCleared] = useState(false);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [triggerCount, setTriggerCount] = useState(0);
  const [errorInfo, setErrorInfo] = useState<ErrorInfo | null>(null);

  useEffect(() => {
    let active = true;
    let timerId: NodeJS.Timeout | null = null;

    const fetchStatus = async () => {
      try {
        setLoading(true);
        setErrorInfo(null);
        const data = await apiService.getServerStatus();
        if (active) {
          setServerStatus(data);
          setRetryAttempt(0);
        }
      } catch (err: unknown) {
        console.error('Could not connect to backend server:', err);
        if (active) {
          const error = err as { status?: number; message?: string; detail?: string };
          const status = error.status;
          const message = error.message || 'Service temporarily unavailable.';
          const detail = error.detail;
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
    fetchStatus();
    return () => {
      active = false;
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [triggerCount, retryAttempt]);

  const handleRetry = () => {
    setRetryAttempt(0);
    setTriggerCount((prev) => prev + 1);
  };

  const handleClearHistory = () => {
    localStorage.removeItem('truth_engine_user');
    setCleared(true);
    setTimeout(() => setCleared(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="space-y-1 border-b border-[#E8E8E8] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#E8E8E8] text-xs font-mono text-[#111111]">
          <Settings className="w-3.5 h-3.5" />
          <span>CONFIGURATION</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">
          System Settings & API Telemetry
        </h1>
        <p className="text-xs text-[#666666]">
          Manage security integrations, engine status, and local session storage.
        </p>
      </div>

      <div className="space-y-6">
        {/* Core Status Card */}
        <div className="truth-card p-6 bg-[#FFFFFF] border border-[#E8E8E8] rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8E8E8] pb-3">
            <h3 className="text-xs font-mono font-bold uppercase text-[#111111]">
              Threat Intelligence Engine Status
            </h3>
            <span className="text-[10px] font-mono text-[#999999]">HYBRID ARCHITECTURE</span>
          </div>

          <p className="text-xs text-[#666666] leading-relaxed">
            Truth Engine automatically routes verification requests through live APIs or offline deterministic models based on environment configurations.
          </p>

          <div className="pt-2">
            {loading ? (
              <p className="text-xs text-[#999999] font-mono animate-pulse">Checking node connectivity...</p>
            ) : serverStatus ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    name: 'Google Gemini 2.5 API',
                    mock: serverStatus.mock_mode.gemini,
                    desc: 'Explainable AI summaries & synthetic language forensics.',
                  },
                  {
                    name: 'VirusTotal Threat Intel',
                    mock: serverStatus.mock_mode.virustotal,
                    desc: 'Public URL & malware domain blacklists.',
                  },
                  {
                    name: 'Google Safe Browsing API',
                    mock: serverStatus.mock_mode.safebrowsing,
                    desc: 'Phishing domain database cross-referencing.',
                  },
                  {
                    name: 'MongoDB Atlas Storage',
                    mock: serverStatus.mock_mode.mongodb,
                    desc: 'Persists user scans and security audit logs.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E8E8E8] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#111111]">{item.name}</span>
                      {item.mock ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#FFF8E1] text-[#C08400] text-[9px] font-mono font-bold uppercase border border-[#FFE082]">
                          OFFLINE / SIMULATED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#1F7A3E] text-[9px] font-mono font-bold uppercase border border-[#C8E6C9]">
                          ACTIVE / LIVE
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-[#666666] leading-normal">{item.desc}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-[#7F1D1D]/10 border border-[#F87171]/20 space-y-4 max-w-xl mx-auto text-center shadow-lg">
                <div className="flex flex-col items-center gap-2">
                  <AlertTriangle className="w-8 h-8 text-[#F87171]" />
                  <h3 className="text-base font-bold text-white font-mono">{errorInfo ? getErrorMessage(errorInfo).title : 'Service Temporarily Unavailable'}</h3>
                  <p className="text-xs text-[#CBD5E1] max-w-md leading-relaxed">
                    {errorInfo ? getErrorMessage(errorInfo).description : 'The security command server is currently offline or unreachable. Please verify your connection or retry.'}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleRetry}
                    disabled={loading}
                    className="px-5 py-2.5 rounded-full bg-white text-[#111827] text-xs font-semibold hover:bg-[#E2E8F0] disabled:opacity-50 transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    {loading ? 'Checking...' : 'Retry Connection'}
                  </button>
                  {errorInfo && retryAttempt < 3 && isRetryableError(errorInfo.status) && (
                    <span className="text-[10px] text-[#94A3B8] font-mono animate-pulse">
                      Retrying automatically (Attempt {retryAttempt + 1}/3)...
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Local Session Card */}
        <div className="truth-card p-6 bg-[#FFFFFF] border border-[#E8E8E8] rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#E8E8E8] pb-3">
            <h3 className="text-xs font-mono font-bold uppercase text-[#111111]">
              Browser Cache & Session Purge
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-[#111111]">Clear Local Session Tokens</h4>
              <p className="text-[11px] text-[#666666]">
                Removes local browser preferences and cached scan IDs. Server data remains intact.
              </p>
            </div>

            <button
              onClick={handleClearHistory}
              type="button"
              className="px-4 py-2 rounded-full bg-[#FFEBEE] hover:bg-[#FFCDD2] text-[#C62828] text-xs font-semibold transition-all shrink-0"
            >
              {cleared ? 'Cache Cleared' : 'Purge Browser Cache'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
