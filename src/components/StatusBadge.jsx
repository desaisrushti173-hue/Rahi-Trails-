import React from 'react';
import {
  BadgeCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Ban,
  AlertTriangle,
} from 'lucide-react';

const STATUS_MAP = {
  verified: {
    label: 'Verified',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: BadgeCheck,
  },
  pending: {
    label: 'Pending',
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Clock,
  },
  accepted: {
    label: 'Confirmed',
    classes: 'bg-[#075B53]/8 text-[#075B53] border-[#075B53]/20',
    icon: CheckCircle2,
  },
  completed: {
    label: 'Completed',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  rejected: {
    label: 'Rejected',
    classes: 'bg-red-50 text-red-700 border-red-200',
    icon: XCircle,
  },
  cancelled: {
    label: 'Cancelled',
    classes: 'bg-slate-100 text-slate-600 border-slate-200',
    icon: Ban,
  },
  active: {
    label: 'Active',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  suspended: {
    label: 'Suspended',
    classes: 'bg-red-50 text-red-700 border-red-200',
    icon: Ban,
  },
  open: {
    label: 'Open Review',
    classes: 'bg-orange-50 text-[#B86016] border-orange-200',
    icon: AlertTriangle,
  },
  resolved: {
    label: 'Resolved',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  dismissed: {
    label: 'Dismissed',
    classes: 'bg-slate-100 text-slate-600 border-slate-200',
    icon: Ban,
  },
};

export default function StatusBadge({ status, labelOverride }) {
  const cfg = STATUS_MAP[status] || {
    label: status || 'Unknown',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Clock,
  };
  const Icon = cfg.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${cfg.classes}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      <span>{labelOverride || cfg.label}</span>
    </span>
  );
}
