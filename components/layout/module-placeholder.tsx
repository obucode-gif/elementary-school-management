'use client';

import Link from 'next/link';
import { ArrowLeft, Hammer } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import type { LucideIcon } from 'lucide-react';

type ModulePlaceholderProps = {
  moduleKey: string;
  icon: LucideIcon;
};

export function ModulePlaceholder({ moduleKey, icon: Icon }: ModulePlaceholderProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary">
            <Icon className="h-[22px] w-[22px] text-primary" />
          </span>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            {t(moduleKey)}
          </h2>
        </div>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 px-6 py-14 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <Hammer className="h-7 w-7 text-primary" />
          </span>
          <div className="space-y-1.5">
            <p className="text-lg font-semibold text-foreground">
              {t(moduleKey)} — {t('comingSoon')}
            </p>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
              {t('comingSoonBody')}
            </p>
          </div>
          <Button asChild variant="outline" className="mt-2">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('backToDashboard')}
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
