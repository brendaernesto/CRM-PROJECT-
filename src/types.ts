export type LeadStatus = 'Novo Lead' | 'Qualificado' | 'Negociação' | 'Atenção' | 'Ganhos' | 'Perdidos';
export type TaskType = 'Call' | 'Reunião' | 'E-mail' | 'Visita';
export type TaskStatus = 'Pendente' | 'Concluído' | 'Urgente';

export interface Lead {
  id: string;
  name: string;
  company: string;
  value: number;
  status: LeadStatus;
  lastInteraction: string;
  avatar?: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  role: string;
  value: number;
  expectedDate: string;
  status: string;
  avatar?: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  type: TaskType;
  status: TaskStatus;
  time: string;
  date: string;
  relatedId?: string;
  relatedName?: string;
}

export interface Interaction {
  id: string;
  clientId: string;
  type: string;
  content: string;
  date: string;
  time: string;
}
