"use client";

import React from "react";

export const LogsManagerVisual: React.FC<{ className?: string }> = ({
  className,
}) => {
  return (
    <div className={`flex items-center justify-center ${className ?? ""}`}>
      <div
        className="relative w-full h-[160px] max-w-[240px] bg-[#0f172a] rounded-xl border border-slate-700 overflow-hidden shadow-2xl"
      >
        {/* Dashboard header */}
        <div className="absolute top-0 left-0 w-full h-8 bg-slate-900 border-b border-slate-700 flex items-center px-3 gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] font-mono text-slate-300 tracking-tight">
            LOGS<span className="text-blue-400">.MGR</span>
          </span>
          <div className="ml-auto flex gap-1">
            <div className="w-1 h-1 bg-slate-600 rounded-full" />
            <div className="w-1 h-1 bg-slate-600 rounded-full" />
            <div className="w-1 h-1 bg-slate-600 rounded-full" />
          </div>
        </div>

        {/* KPI stat row */}
        <div className="absolute top-10 left-2 right-2 flex gap-1 h-4">
          <div className="flex-1 bg-slate-800/50 rounded border border-slate-700/50 flex items-center justify-center">
            <span className="text-[8px] font-bold text-blue-400">4.2k</span>
          </div>
          <div className="flex-1 bg-slate-800/50 rounded border border-slate-700/50 flex items-center justify-center">
            <span className="text-[8px] font-bold text-emerald-400">12</span>
          </div>
          <div className="flex-1 bg-slate-800/50 rounded border border-slate-700/50 flex items-center justify-center">
            <span className="text-[8px] font-bold text-amber-400">3</span>
          </div>
          <div className="flex-1 bg-slate-800/50 rounded border border-slate-700/50 flex items-center justify-center">
            <span className="text-[8px] font-bold text-red-400">1</span>
          </div>
        </div>

        {/* Log event rows */}
        <div className="absolute top-[42px] left-2 right-2 h-[84px] overflow-hidden">
          <div className="flex flex-col gap-1">
            {/* Row 1 - high severity */}
            <div className="flex items-center gap-1.5 h-4 px-1 bg-slate-900/40 rounded border border-slate-700/30">
              <div className="w-0.5 h-3 bg-red-500 rounded-full" />
              <span className="text-[8px] font-mono text-slate-400">14:32:11</span>
              <span className="ml-auto text-[8px] font-mono text-red-400">CRIT</span>
              <span className="text-[8px] text-slate-500">Failed login</span>
              <span className="text-[8px] font-mono text-slate-600">10.0.0.44</span>
            </div>
            {/* Row 2 - medium severity */}
            <div className="flex items-center gap-1.5 h-4 px-1 bg-slate-900/20 rounded border border-slate-700/20">
              <div className="w-0.5 h-3 bg-amber-500 rounded-full" />
              <span className="text-[8px] font-mono text-slate-400">14:32:08</span>
              <span className="ml-auto text-[8px] font-mono text-amber-400">WARN</span>
              <span className="text-[8px] text-slate-500">API timeout</span>
              <span className="text-[8px] font-mono text-slate-600">api-gw-02</span>
            </div>
            {/* Row 3 - low severity */}
            <div className="flex items-center gap-1.5 h-4 px-1 bg-slate-900/10 rounded border border-slate-700/20">
              <div className="w-0.5 h-3 bg-emerald-500 rounded-full" />
              <span className="text-[8px] font-mono text-slate-400">14:32:05</span>
              <span className="ml-auto text-[8px] font-mono text-emerald-400">INFO</span>
              <span className="text-[8px] text-slate-500">Health check OK</span>
              <span className="text-[8px] font-mono text-slate-600">worker-01</span>
            </div>
            {/* Row 4 */}
            <div className="flex items-center gap-1.5 h-4 px-1 bg-slate-900/20 rounded border border-slate-700/20">
              <div className="w-0.5 h-3 bg-red-500 rounded-full" />
              <span className="text-[8px] font-mono text-slate-400">14:32:02</span>
              <span className="ml-auto text-[8px] font-mono text-red-400">ERR</span>
              <span className="text-[8px] text-slate-500">Connection reset</span>
              <span className="text-[8px] font-mono text-slate-600">db-primary</span>
            </div>
          </div>
        </div>

        {/* Timeline sparkline bottom */}
        <div className="absolute bottom-0 left-0 w-full h-6 bg-slate-900 border-t border-slate-700 flex items-center px-3 gap-1">
          <span className="text-[8px] text-slate-500 font-mono">14:30</span>
          <div className="ml-auto flex gap-0.5 h-4 items-end">
            <div className="w-1 bg-slate-600 rounded-sm" style={{ height: "40%" }} />
            <div className="w-1 bg-slate-500 rounded-sm" style={{ height: "60%" }} />
            <div className="w-1 bg-blue-500 rounded-sm" style={{ height: "80%" }} />
            <div className="w-1 bg-slate-500 rounded-sm" style={{ height: "50%" }} />
            <div className="w-1 bg-amber-500 rounded-sm" style={{ height: "90%" }} />
            <div className="w-1 bg-red-500 rounded-sm" style={{ height: "30%" }} />
            <div className="w-1 bg-emerald-500 rounded-sm" style={{ height: "70%" }} />
            <span className="text-[8px] text-slate-500 font-mono ml-1">now</span>
          </div>
        </div>

        {/* Severity badge top-right */}
        <div className="absolute top-2 right-2 flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
          <span className="text-[9px] font-bold text-red-400">ALERT</span>
        </div>
      </div>
    </div>
  );
};
