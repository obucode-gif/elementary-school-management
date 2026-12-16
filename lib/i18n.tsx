'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export const locales = ['en', 'om', 'am'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  om: 'Afaan Oromo',
  am: 'አማርኛ',
};

type Dictionary = Record<string, string>;

const en: Dictionary = {
  appName: 'Elementary School Management System',
  appShortName: 'School MS',
  schoolName: 'Abdisa Elementary School',
  schoolMotto: 'Learning Today, Leading Tomorrow',
  sampleDataNotice: 'Sample data for demonstration only',
  // Navigation
  dashboard: 'Dashboard',
  students: 'Students',
  teachers: 'Teachers',
  parents: 'Parents',
  classes: 'Classes',
  subjects: 'Subjects',
  attendance: 'Attendance',
  examinations: 'Examinations',
  results: 'Results',
  finance: 'Finance',
  library: 'Library',
  inventory: 'Inventory',
  reports: 'Reports',
  settings: 'Settings',
  // Nav groups
  groupOverview: 'Overview',
  groupPeople: 'People',
  groupAcademics: 'Academics',
  groupOperations: 'Operations',
  groupAdmin: 'Administration',
  // Dashboard
  welcomeBack: 'Welcome back',
  dashboardSubtitle: "Here's what's happening at your school today",
  totalStudents: 'Total Students',
  totalTeachers: 'Total Teachers',
  totalClasses: 'Classes',
  attendanceToday: "Today's Attendance",
  present: 'Present',
  absent: 'Absent',
  late: 'Late',
  boysCount: 'Boys',
  girlsCount: 'Girls',
  acrossGrades: 'Across grades 1-4',
  activeStaff: 'Active staff members',
  grade1To4: 'Grades 1 to 4',
  comparedToYesterday: 'Compared to yesterday',
  studentsByGrade: 'Students by Grade',
  recentAnnouncements: 'Recent Announcements',
  seeAll: 'See all',
  viewDetails: 'View details',
  comingSoon: 'Coming soon',
  comingSoonBody:
    'This module will be connected to the database in a future development stage. The layout and navigation are ready for it.',
  backToDashboard: 'Back to Dashboard',
  language: 'Language',
  today: 'Today',
  academicYear: 'Academic Year',
  // Announcements
  ann1Title: 'Parent-teacher meeting on Friday',
  ann1Body: 'All parents of grade 2 students are invited to the assembly hall at 2:00 PM.',
  ann2Title: 'First semester examinations begin next week',
  ann2Body: 'Teachers should submit exam papers to the director office by Wednesday.',
  ann3Title: 'New library books arrived',
  ann3Body: '24 new storybooks and textbooks are now available for borrowing.',
};

const om: Dictionary = {
  appName: 'Sagantaa Bulmaa Mana Barumsaa',
  appShortName: 'Bulmaa Manaa',
  schoolName: 'Mana Barumsaa Abdisaa',
  schoolMotto: 'Har&#39;a Barachuu, Boru Bulchiinsa',
  sampleDataNotice: 'Yaada agarsiisuu qofaaf',
  dashboard: 'Cuunfaa',
  students: 'Barattootaa',
  teachers: 'Akkasattootaa',
  parents: 'Maatadootaa',
  classes: 'Kutaawwan',
  subjects: 'Walduraa&#39;insa',
  attendance: 'Argamuu',
  examinations: 'Qormaata',
  results: 'Bu&#39;aa',
  finance: 'Maallaqa',
  library: 'Kuusaa Kitaba',
  inventory: 'Meeshaalee',
  reports: 'Gabaasa',
  settings: 'Qindaa&#39;ina',
  groupOverview: 'Ilaalcha',
  groupPeople: 'Namoota',
  groupAcademics: 'Barachisi',
  groupOperations: 'Hojii',
  groupAdmin: 'Bulchiinsa',
  welcomeBack: 'Baga nagaan deebi&#39;e',
  dashboardSubtitle: 'Kun kan har&#39;a mana barumsaa keetti ta&#39;aa jiru',
  totalStudents: 'Barattoota Guutuu',
  totalTeachers: 'Akkasattoota Guutuu',
  totalClasses: 'Kutaawwan',
  attendanceToday: 'Argamuu Har&#39;aa',
  present: 'Argame',
  absent: 'Dhabame',
  late: 'Daddarbaa',
  boysCount: 'Dhiirsa',
  girlsCount: 'Dubartii',
  acrossGrades: 'Sadarkaa 1-4 marree',
  activeStaff: 'Hojjetootaa sochii jiran',
  grade1To4: 'Sadarkaa 1 hanga 4',
  comparedToYesterday: 'Kan kalee waliin',
  studentsByGrade: 'Sadarkaan Barattootaa',
  recentAnnouncements: 'Beekamtota Adda Done',
  seeAll: 'Hunda ilaali',
  viewDetails: 'Ibsa ilaali',
  comingSoon: 'Ani dhufu',
  comingSoonBody:
    'Kun tarreensaa kunnii yeroo gadii dhufu keatti daatabeesii waliin hiikkama. Yeroo kanaaf qopheessameera.',
  backToDashboard: 'Cuunfaa Gadi deebi&#39;i',
  language: 'Afaan',
  today: 'Har&#39;a',
  academicYear: 'Bara Barateessaa',
  ann1Title: 'Wal argisiisa maatadootaa qarshiyya',
  ann1Body: 'Maatadootni sadarkaa 2 hundi sa&#39;aa 2:00 irraa waajjira walitti qabaamsifaman.',
  ann2Title: 'Qormaatni addunyaa addunyaa tofu',
  ann2Body: 'Akkasattonni qormaata waajjira abbaa alangaa qarshiyya dhufu duratti hiikan qabaatu.',
  ann3Title: 'Kitabota kuusaa haaraan dhufan',
  ann3Body: 'Kitabota seenichaa fi barachisaa haaraan 24 ammaa argamuun jira.',
};

const am: Dictionary = {
  appName: 'የመደበኛ ትምህርት ትምህርቲ አስተዳደር ሥርዓት',
  appShortName: 'ትምህርቲ አስተዳደር',
  schoolName: 'አብዲሳ የመጀመሪያ ደረጃ ትምህርት ቤት',
  schoolMotto: 'ዛሬ መማር፣ ነገ መርታት',
  sampleDataNotice: 'ለማሳያ ብቻ የተዘጋጀ ናሙና መረጃ',
  dashboard: 'ዳሽቦርድ',
  students: 'ተማሪዎች',
  teachers: 'መምህራን',
  parents: 'ወላጆች',
  classes: 'ክፍሎች',
  subjects: 'ትምህርቶች',
  attendance: 'የመገኘት ሁኔታ',
  examinations: 'ፈተናዎች',
  results: 'ውጤቶች',
  finance: 'ፋይናንስ',
  library: 'ቤተ መጻሕፍት',
  inventory: 'እቃዎች',
  reports: 'ሪፖርቶች',
  settings: 'ቅንብሮች',
  groupOverview: 'አጠቃላይ እይታ',
  groupPeople: 'ሰዎች',
  groupAcademics: 'ትምህርት',
  groupOperations: 'ሥራዎች',
  groupAdmin: 'አስተዳደር',
  welcomeBack: 'እንኳን ደህና መጡ',
  dashboardSubtitle: 'ዛሬ በትምህርት ቤታችሁ የሚከሰተው ይሄ ነው',
  totalStudents: 'ጠቅላላ ተማሪዎች',
  totalTeachers: 'ጠቅላላ መምህራን',
  totalClasses: 'ክፍሎች',
  attendanceToday: 'የዛሬ መገኘት',
  present: 'መጥተዋል',
  absent: 'አልመጡም',
  late: 'ዘግይተዋል',
  boysCount: 'ወንዶች',
  girlsCount: 'ሴቶች',
  acrossGrades: 'ከ1-4 ደረጃዎች',
  activeStaff: 'በሥራ ላይ ያሉ ሠራተኞች',
  grade1To4: 'ከ1 እስከ 4 ደረጃ',
  comparedToYesterday: 'ከትናንት ጋር ሲነጻጸር',
  studentsByGrade: 'በደረጃ ተማሪዎች',
  recentAnnouncements: 'የቅርብ ጊዜ ማስታወቂያዎች',
  seeAll: 'ሁሉንም ይመልከቱ',
  viewDetails: 'ዝርዝር ይመልከቱ',
  comingSoon: 'በቅርቡ ይመጣል',
  comingSoonBody:
    'ይህ ክፍል በሚቀጥሉት የልማት ዙሮች ከመረጃ ቋቱ ጋር ይገናኛል። አቀማመጡና አሰሳው ቀድሞ ዝግጁ ነው።',
  backToDashboard: 'ወደ ዳሽቦርድ ተመለስ',
  language: 'ቋንቋ',
  today: 'ዛሬ',
  academicYear: 'የትምህርት ዓመት',
  ann1Title: 'የወላጅ-መምህራን ስብሰባ ዓርብ',
  ann1Body: 'የ2ኛ ደረጃ ተማሪዎች ወላጆች ሁሉ ከሰዓት 2፡00 ላይ በስብሰባ አዳራሹ ይጋበዛሉ።',
  ann2Title: 'የመጀመሪያ ሴሚስተር ፈተናዎች ሳምንት ላይ ይጀምራሉ',
  ann2Body: 'መምህራን የፈተና ገለባዎችን በረቡዕ ቀን በዳይሬክቶር ቢሮ ላይ አሳልፈው ይሁኑ።',
  ann3Title: 'አዲስ የቤተ መጻሕፍት መጻሕፍት ደረሱ',
  ann3Body: '24 አዲስ የታሪክና የትምህርት መጻሕፍት ለመበደር ዝግጁ ሆነዋል።',
};

const dictionaries: Record<Locale, Dictionary> = { en, om, am };

type I18nContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: (key) => en[key] ?? key,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('sms-locale');
    if (saved && (locales as readonly string[]).includes(saved)) {
      setLocaleState(saved as Locale);
    }
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem('sms-locale', l);
  }, []);

  const t = useCallback(
    (key: string) => dictionaries[locale][key] ?? dictionaries.en[key] ?? key,
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
