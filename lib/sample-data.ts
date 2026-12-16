// SAMPLE DATA ONLY — clearly labeled placeholder values for the first
// development stage. These will be replaced by real PostgreSQL-backed
// queries in a later stage.

export const sampleStats = {
  totalStudents: 486,
  totalTeachers: 24,
  totalClasses: 16,
  attendance: {
    present: 438,
    absent: 32,
    late: 16,
    rate: 90.1,
    trend: 1.8,
  },
  boys: 251,
  girls: 235,
};

export const sampleEnrollmentByGrade = [
  { grade: 'Grade 1', students: 142 },
  { grade: 'Grade 2', students: 128 },
  { grade: 'Grade 3', students: 118 },
  { grade: 'Grade 4', students: 98 },
];

export const sampleAnnouncements = [
  { id: 1, titleKey: 'ann1Title', bodyKey: 'ann1Body', date: '2026-12-12' },
  { id: 2, titleKey: 'ann2Title', bodyKey: 'ann2Body', date: '2026-12-10' },
  { id: 3, titleKey: 'ann3Title', bodyKey: 'ann3Body', date: '2026-12-08' },
];
