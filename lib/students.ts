export type Student = {
  id: string;
  first_name: string;
  last_name: string;
  gender: 'male' | 'female';
  date_of_birth: string | null;
  grade: number;
  section: string | null;
  parent_name: string | null;
  parent_phone: string | null;
  address: string | null;
  notes: string | null;
  enrolled_at: string;
  created_at: string;
  updated_at: string;
};

export type StudentInput = {
  first_name: string;
  last_name: string;
  gender: 'male' | 'female';
  date_of_birth: string | null;
  grade: number;
  section: string | null;
  parent_name: string | null;
  parent_phone: string | null;
  address: string | null;
  notes: string | null;
};
