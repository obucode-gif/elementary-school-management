'use client';

import { ClipboardList } from 'lucide-react';
import { ModulePlaceholder } from '@/components/layout/module-placeholder';

export default function AttendancePage() {
  return <ModulePlaceholder moduleKey="attendance" icon={ClipboardList} />;
}
