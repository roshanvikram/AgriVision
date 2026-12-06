'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Activity, AlertTriangle, TrendingUp, Layers, MapPin, 
  Terminal, GitFork, MessageSquare, BookOpen, Wrench, 
  Camera, CheckCircle2, Database, ShieldAlert, Settings, 
  FileText, ShieldCheck, ChevronRight
} from 'lucide-react';
import { UserRole } from '@/types/sentinel';

interface AppSidebarProps {
  userRole?: UserRole;
}

export function AppSidebar({ userRole = 'SYSTEM_ADMIN' }: AppSidebarProps) {
  const pathname = usePathname();

  interface NavItem {
    label: string;
    href: string;
    icon: any;
    roles: string[];
    badge?: string;
  }

  interface NavSection {
    group: string;
    items: NavItem[];
  }

  // Navigation Groups aligned with Specification
  const navSections: NavSection[] = [
    {
      group: 'OVERVIEW',
      items: [
        { label: 'Situational Awareness', href: '/app/overview', icon: Activity, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'FIELD_INSPECTOR', 'VIEW_ONLY'] },
      ]
    },
    {
      group: 'INTELLIGENCE',
      items: [
        { label: 'Incident Intelligence', href: '/app/incidents', icon: AlertTriangle, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'FIELD_INSPECTOR', 'VIEW_ONLY'] },
        { label: 'Predictive Early Warning', href: '/app/predictive', icon: TrendingUp, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'VIEW_ONLY'] },
        { label: 'Infrastructure Digital Twin', href: '/app/digital-twin', icon: Layers, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'VIEW_ONLY'] },
        { label: 'Geo Intelligence Map', href: '/app/map', icon: MapPin, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'FIELD_INSPECTOR', 'VIEW_ONLY'] },
      ]
    },
    {
      group: 'AI COMMAND',
      items: [
        { label: 'AI Command Centre', href: '/app/ai-command', icon: Terminal, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER'] },
        { label: 'What-If Simulator', href: '/app/simulation', icon: GitFork, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER'] },
        { label: 'Knowledge Intelligence (RAG)', href: '/app/knowledge', icon: BookOpen, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'FIELD_INSPECTOR', 'VIEW_ONLY'] },
      ]
    },
    {
      group: 'OPERATIONS',
      items: [
        { label: 'Interventions & Approvals', href: '/app/interventions', icon: Wrench, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER'] },
        { label: 'Field Operations (Mobile)', href: '/app/field', icon: Camera, roles: ['SYSTEM_ADMIN', 'ZONE_OFFICER', 'FIELD_INSPECTOR'] },
        { label: 'Before/After Verification', href: '/app/verification', icon: CheckCircle2, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'FIELD_INSPECTOR'] },
      ]
    },
    {
      group: 'DATA INTELLIGENCE',
      items: [
        { label: 'Archive 2 Dataset Explorer', href: '/app/dataset', icon: Database, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'VIEW_ONLY'], badge: 'Primary' },
      ]
    },
    {
      group: 'GOVERNANCE',
      items: [
        { label: 'Audit Trail', href: '/app/audit', icon: FileText, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'VIEW_ONLY'] },
        { label: 'AI Governance & Sentinel Guard', href: '/app/governance', icon: ShieldCheck, roles: ['SYSTEM_ADMIN'] },
        { label: 'Terminal Settings & RBAC', href: '/app/settings', icon: Settings, roles: ['SYSTEM_ADMIN', 'DISTRICT_OFFICER'] },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#0A192F] border-r border-slate-800 text-slate-300 flex flex-col shrink-0 select-none text-xs">
      
      {/* Scrollable Navigation Items */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {navSections.map((section) => {
          // Filter items based on user role
          const visibleItems = section.items.filter(item => item.roles.includes(userRole));
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.group}>
              <div className="px-2 pb-1.5 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                {section.group}
              </div>
              <div className="space-y-0.5">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== '/app/overview' && pathname?.startsWith(item.href));

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`flex items-center justify-between px-2.5 py-2 rounded-lg transition-colors group ${
                        isActive
                          ? 'bg-blue-600 text-white font-semibold shadow-sm'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'}`} />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.badge && (
                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${
                          isActive 
                            ? 'bg-blue-700 text-white border-blue-400' 
                            : 'bg-emerald-950 text-emerald-400 border-emerald-800'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer Info */}
      <div className="p-3 border-t border-slate-800/80 bg-[#06101E] text-[10px] font-mono text-slate-400 space-y-1">
        <div className="flex items-center justify-between">
          <span>Active Role:</span>
          <span className="text-white font-bold">{userRole}</span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span>Node Telemetry:</span>
          <span className="text-emerald-400">Synchronized</span>
        </div>
      </div>
    </aside>
  );
}
