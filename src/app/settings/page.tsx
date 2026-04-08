'use client';

import { useState } from 'react';

const STORAGE_KEYS = [
  'factory-reset-current-day',
  'factory-reset-fasting-log',
  'factory-reset-checklist',
  'factory-reset-activity',
  'factory-reset-transformation',
  'factory-reset-symptoms',
  'factory-reset-fasting-timer',
];

export default function SettingsPage() {
  const [showModal, setShowModal] = useState(false);

  // ---------------------------------------------------------------------------
  // Export CSV Logic
  // ---------------------------------------------------------------------------
  const exportData = () => {
    let csv = 'Type,Date,Data\n';

    STORAGE_KEYS.forEach((key) => {
      const raw = localStorage.getItem(key);
      if (!raw) return;

      try {
        if (key === 'factory-reset-current-day') {
          // Special case for single primitive
          csv += `CurrentDay,,${raw}\n`;
        } else if (key === 'factory-reset-fasting-timer') {
          // Special case for active timer object
          csv += `ActiveTimer,,${raw}\n`;
        } else {
          // Standard array logs
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            parsed.forEach((row) => {
              const { date, ...rest } = row;
              // Escape quotes for CSV
              const dataStr = JSON.stringify(rest).replace(/"/g, '""');
              csv += `${key},${date || ''},"${dataStr}"\n`;
            });
          }
        }
      } catch {
        // Skip mangled data
      }
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `factory_reset_health_data_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ---------------------------------------------------------------------------
  // Reset App Logic
  // ---------------------------------------------------------------------------
  const resetApp = () => {
    STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    // Hard refresh to clear memory state and redirect to dashboard
    window.location.href = '/';
  };

  return (
    <>
      <div className="flex flex-col gap-6 pt-2">
        <div className="text-center">
          <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white transition-colors duration-500">
            Settings & Data
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Manage your local progress
          </p>
        </div>

        {/* Data Cards */}
        <div className="flex flex-col gap-4">
          
          {/* Export Card */}
          <div className="rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                  <path fillRule="evenodd" d="M4.25 5.5a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 12.75 17h-8.5A2.25 2.25 0 0 1 2 14.75v-8.5A2.25 2.25 0 0 1 4.25 4h5a.75.75 0 0 1 0 1.5h-5Z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M6.194 12.753a.75.75 0 0 0 1.06.053L16.5 4.44v2.81a.75.75 0 0 0 1.5 0v-4.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0 0 1.5h2.553l-9.056 8.194a.75.75 0 0 0-.053 1.06Z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 dark:text-white">Export Timeline</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Download all your logged symptoms, fasts, and checklists as a CSV file to share with your doctor.
                </p>
                <button
                  onClick={exportData}
                  className="mt-4 rounded-xl bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-200 active:scale-95"
                >
                  Download CSV
                </button>
              </div>
            </div>
          </div>

          {/* Reset Card */}
          <div className="rounded-3xl bg-red-50/50 dark:bg-red-950/20 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] ring-1 ring-red-100 dark:ring-red-900/30 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                  <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 3.75M10 2c-.68 0-1.25.556-1.25 1.25v.656a42.106 42.106 0 0 1 2.5 0V3.25C11.25 2.556 10.68 2 10 2" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-red-700">Delete All Data</h3>
                <p className="mt-1 text-xs text-red-500/80">
                  This completely resets your 180-day progress. All fasts, symptoms, and settings will be permanently erased.
                </p>
                <button
                  onClick={() => setShowModal(true)}
                  className="mt-4 rounded-xl bg-red-500/10 px-5 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-500/20 active:scale-95"
                >
                  Factory Reset App
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Warning Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-sm animate-modal-in rounded-3xl bg-white dark:bg-slate-800 p-6 shadow-2xl dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] dark:border dark:border-white/5">
            <h3 className="text-center text-lg font-bold text-slate-800 dark:text-white">
              Are you absolutely sure?
            </h3>
            <p className="mt-2 text-center text-sm text-slate-500">
              This will wipe everything. You will be sent back to Day 1. This action cannot be undone.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={resetApp}
                className="w-full rounded-2xl bg-red-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-all hover:bg-red-600 active:scale-[0.98]"
              >
                Yes, erase my data
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="w-full rounded-2xl bg-slate-100 dark:bg-slate-700 px-6 py-3.5 text-sm font-bold text-slate-600 dark:text-slate-300 transition-all hover:bg-slate-200 dark:hover:bg-slate-600 active:scale-[0.98]"
              >
                Cancel, keep my progress
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
