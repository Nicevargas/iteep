
export interface Student {
  id: string;
  name: string;
  registration: string;
  status: 'Ativo' | 'Inativo';
}

export interface PaymentStatus {
  id: string;
  studentName: string;
  dueDate: string;
  amount: number;
  status: 'Pago' | 'Pendente' | 'Atrasado';
}

export interface ClassSchedule {
  id: string;
  module: string;
  subject: string;
  teacher: string;
  date: string;
  time: string;
}

export type ViewState = 'landing' | 'login' | 'dashboard';
