import React from 'react';
import { Clock, Trash2, Edit2 } from 'lucide-react';
import { Lead } from '../../types';
import { useCRM } from '../../hooks/useCRM';

interface LeadCardProps {
  lead: Lead;
  onEdit?: (lead: Lead) => void;
}

export function LeadCard({ lead, onEdit }: LeadCardProps) {
  const { deleteLead } = useCRM();
  const statusColors: Record<string, string> = {
    'Novo Lead': 'bg-primary-container/20 text-primary',
    'Qualificado': 'bg-secondary-container text-on-secondary-container',
    'Negociação': 'bg-tertiary-container/20 text-tertiary',
    'Atenção': 'bg-error-container text-on-error-container',
  };

  return (
    <div className="bg-surface-container-lowest p-5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.04)] border border-surface-container hover:shadow-md transition-all group duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          {lead.avatar && (
            <img src={lead.avatar} alt={lead.name} className="w-10 h-10 rounded-full object-cover border border-outline-variant" />
          )}
          <div>
            <h3 className="font-bold text-on-surface text-base">{lead.name}</h3>
            <p className="text-xs text-outline">{lead.company}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[lead.status] || statusColors['Novo Lead']}`}>
            {lead.status}
          </span>
          <button 
            onClick={() => onEdit?.(lead)}
            className="p-1.5 text-outline hover:text-primary hover:bg-primary-container/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => deleteLead(lead.id)}
            className="p-1.5 text-outline hover:text-error hover:bg-error-container/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[9px] text-outline uppercase font-bold tracking-widest mb-0.5">Valor Estimado</p>
          <p className="font-bold text-primary text-lg">
            {lead.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-outline flex items-center justify-end gap-1 font-medium">
            <Clock size={12} /> {lead.lastInteraction}
          </p>
        </div>
      </div>
    </div>
  );
}
