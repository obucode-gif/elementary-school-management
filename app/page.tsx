'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  School,
  Users,
  UserSquare2,
  AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import {
  sampleStats,
  sampleAnnouncements,
} from '@/lib/sample-data';

export default function DashboardPage() {
  const { t } = useI18n();
  const [studentCount, setStudentCount] = useState<number | null>(null);
  const [boysCount, setBoysCount] = useState(0);
  const [girlsCount, setGirlsCount] = useState(0);
  const [byGrade, setByGrade] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    supabase
      .from('students')
      .select('gender, grade')
      .then(({ data, error }) => {
        if (error || !data) return;
        setStudentCount(data.length);
        setBoysCount(data.filter((s) => s.gender === 'male').length);
        setGirlsCount(data.filter((s) => s.gender === 'female').length);
        const counts = [0, 0, 0, 0];
        for (const s of data) {
          if (s.grade >= 1 && s.grade <= 4) counts[s.grade - 1] += 1;
        }
        setByGrade(counts);
      });
  }, []);

  const hasRealStudents = studentCount !== null && studentCount > 0;

  const statCards = [
    {
      key: 'totalStudents',
      value: hasRealStudents
        ? (studentCount as number).toLocaleString()
        : sampleStats.totalStudents.toLocaleString(),
      icon: Users,
      detail: hasRealStudents
        ? `${boysCount} ${t('boysCount')} · ${girlsCount} ${t('girlsCount')}`
        : `${sampleStats.boys} ${t('boysCount')} · ${sampleStats.girls} ${t('girlsCount')}`,
      sub: t('acrossGrades'),
    },
    {
      key: 'totalTeachers',
      value: sampleStats.totalTeachers.toLocaleString(),
      icon: UserSquare2,
      detail: t('activeStaff'),
      sub: t('grade1To4'),
    },
    {
      key: 'totalClasses',
      value: sampleStats.totalClasses.toLocaleString(),
      icon: School,
      detail: t('grade1To4'),
      sub: t('academicYear') + ': 2026/27',
    },
    {
      key: 'attendanceToday',
      value: `${sampleStats.attendance.rate}%`,
      icon: CalendarCheck,
      detail: `${sampleStats.attendance.present} ${t('present')} · ${sampleStats.attendance.absent} ${t('absent')} · ${sampleStats.attendance.late} ${t('late')}`,
      sub: `${t('comparedToYesterday')}: +${sampleStats.attendance.trend}%`,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">
          {t('welcomeBack')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('dashboardSubtitle')}</p>
      </div>

      {/* Sample data notice */}
      <div className="flex items-start gap-2.5 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
        <span>{t('sampleDataNotice')}</span>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.key} className="transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-muted-foreground">
                      {t(card.key)}
                    </p>
                    <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                      {card.value}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <Icon className="h-[22px] w-[22px] text-primary" />
                  </span>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{card.detail}</p>
                <p className="text-xs text-muted-foreground">{card.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Enrollment by grade */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">{t('studentsByGrade')}</CardTitle>
            <Badge variant={hasRealStudents ? 'default' : 'secondary'}>
              {hasRealStudents ? 'Live data' : t('sampleDataNotice')}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            {(['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4'] as const).map(
              (grade, i) => {
                const students = hasRealStudents ? byGrade[i] : sampleStats.totalStudents === 0 ? 0 : [142, 128, 118, 98][i];
                const total = hasRealStudents
                  ? (studentCount as number)
                  : sampleStats.totalStudents;
                const pct = total > 0 ? Math.round((students / total) * 100) : 0;
                return (
                  <div key={grade} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">{grade}</span>
                      <span className="text-muted-foreground">
                        {students} · {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </CardContent>
        </Card>

        {/* Announcements */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">{t('recentAnnouncements')}</CardTitle>
            <Link
              href="/reports"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t('seeAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            {sampleAnnouncements.map((ann) => (
              <div
                key={ann.id}
                className="rounded-lg border border-border bg-background p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {t(ann.titleKey)}
                  </p>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {ann.date}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t(ann.bodyKey)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
