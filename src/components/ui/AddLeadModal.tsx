import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Building2, DollarSign, Tag } from 'lucide-react';
import { LeadStatus } from '../../types';
import { useCRM } from '../../hooks/useCRM';

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  leadToEdit?: Lead | null;
}

export function AddLeadModal({ isOpen, onClose, leadToEdit }: AddLeadModalProps) {
  const { addLead, updateLead } = useCRM();
  const [name, setName] = useState(leadToEdit?.name || '');
  const [company, setCompany] = useState(leadToEdit?.company || '');
  const [value, setValue] = useState(leadToEdit?.value.toString() || '');
  const [status, setStatus] = useState<LeadStatus>(leadToEdit?.status || 'Novo Lead');

  React.useEffect(() => {
    if (leadToEdit) {
      setName(leadToEdit.name);
      setCompany(leadToEdit.company);
      setValue(leadToEdit.value.toString());
      setStatus(leadToEdit.status);
    } else {
      setName('');
      setCompany('');
      setValue('');
      setStatus('Novo Lead');
    }
  }, [leadToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (leadToEdit) {
      updateLead(leadToEdit.id, {
        name,
        company,
        value: Number(value),
        status,
      });
    } else {
      addLead({
        name,
        company,
        value: Number(value),
        status,
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed inset-x-4 bottom-8 mx-auto max-w-sm bg-surface rounded-3xl shadow-2xl z-[70] overflow-hidden border border-surface-container-highest"
          >
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-primary">
                  {leadToEdit ? 'Editar Lead' : 'Novo Lead'}
                </h3>
                <button onClick={onClose} className="p-2 hover:bg-surface-container-low rounded-xl text-outline">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                  <input 
                    required
                    placeholder="Nome do Contato" 
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container transition-all"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>

                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                  <input 
                    required
                    placeholder="Empresa" 
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container transition-all"
                    value={company}
                    onChange={e => setCompany(e.target.value)}
                  />
                </div>

                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                  <input 
                    required
                    type="number"
                    placeholder="Valor Estimado" 
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container transition-all"
                    value={value}
                    onChange={e => setValue(e.target.value)}
                  />
                </div>

                <div className="relative">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                  <select 
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container appearance-none transition-all"
                    value={status}
                    onChange={e => setStatus(e.target.value as LeadStatus)}
                  >
                    <option value="Novo Lead">Novo Lead</option>
                    <option value="Qualificado">Qualificado</option>
                    <option value="Negociação">Negociação</option>
                    <option value="Atenção">Atenção</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-on-primary py-4 rounded-2xl font-bold active:scale-95 transition-all shadow-lg shadow-primary/20 mt-4"
                >
                  {leadToEdit ? 'Salvar Alterações' : 'Criar Oportunidade'}
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
