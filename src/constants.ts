import { Lead, Task, Client, Interaction } from './types';

export const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Mariana Costa', company: 'Tech Solutions Inc.', value: 45000, status: 'Negociação', lastInteraction: '2h atrás', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
  { id: '2', name: 'Roberto Oliveira', company: 'Geral Logística', value: 12800, status: 'Novo Lead', lastInteraction: '1 dia atrás', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
  { id: '3', name: 'Ana Paula Mendes', company: 'Studio Criativo', value: 8500, status: 'Qualificado', lastInteraction: '3 dias atrás', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop' },
  { id: '4', name: 'Carlos Eduardo', company: 'Educa Plus', value: 150000, status: 'Atenção', lastInteraction: '1 semana atrás', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop' }
];

export const MOCK_TASKS: Task[] = [
  { id: 't1', title: 'Follow-up: TechNow Ltda.', description: 'Ligar para decidir proposta de software', type: 'Call', status: 'Urgente', time: '09:00', date: '2023-10-18', relatedName: 'TechNow Ltda.' },
  { id: 't2', title: 'Reunião de Escopo', description: 'Cliente: Marcos Oliveira', type: 'Reunião', status: 'Pendente', time: '14:30', date: '2023-10-18', relatedName: 'Marcos Oliveira' },
  { id: 't3', title: 'Enviar Orçamento', description: 'Projeto: Renovação Energética', type: 'E-mail', status: 'Pendente', time: '16:30', date: '2023-10-18', relatedName: 'Renovação Energética' }
];

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'Ricardo Almeida', company: 'TechFlow Brasil', role: 'Diretor de Operações', value: 45000, expectedDate: '15 Out 2024', status: 'Em Negociação', email: 'ricardo@techflow.com.br', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop' }
];

export const MOCK_INTERACTIONS: Interaction[] = [
  { id: 'i1', clientId: 'c1', type: 'Proposta Aceita', content: 'Aprovado pelo comitê financeiro.', date: 'Hoje', time: '14:20' },
  { id: 'i2', clientId: 'c1', type: 'E-mail Enviado', content: 'Envio dos termos de serviço atualizados.', date: 'Ontem', time: '10:15' },
  { id: 'i3', clientId: 'c1', type: 'Chamada Realizada', content: 'Follow-up sobre as dúvidas técnicas.', date: '05 Out', time: '09:30' }
];
