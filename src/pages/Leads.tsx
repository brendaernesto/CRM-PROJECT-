import React, { useState } from 'react';
import { TopAppBar } from '../components/layout/TopAppBar';
import { useCRM } from '../hooks/useCRM';
import { LeadCard } from '../components/ui/LeadCard';
import { AddLeadModal } from '../components/ui/AddLeadModal';
import { Search, ChevronDown, Calendar, Plus } from 'lucide-react';

export default function Leads() {
  const { leads, loading } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leadToEdit, setLeadToEdit] = useState<any>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-5">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const handleEdit = (lead: any) => {
    setLeadToEdit(lead);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setLeadToEdit(null);
  };

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <TopAppBar title="Leads" />
      <main className="mt-16 px-5 py-6 space-y-8">
        <section className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
            <input 
              type="text" 
              placeholder="Buscar leads por nome ou empresa..." 
              className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1">
            <button className="whitespace-nowrap px-4 py-2.5 bg-primary-container text-on-primary-container rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
              Status <ChevronDown size={14} />
            </button>
            <button className="whitespace-nowrap px-4 py-2.5 bg-surface-container-high text-on-surface-variant rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
              Prioridade <ChevronDown size={14} />
            </button>
            <button className="whitespace-nowrap px-4 py-2.5 bg-surface-container-high text-on-surface-variant rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
              Data <Calendar size={14} />
            </button>
          </div>
        </section>

        <section className="space-y-4">
          {filteredLeads.map((lead) => (
            <div key={lead.id}>
              <LeadCard lead={lead} onEdit={handleEdit} />
            </div>
          ))}
          {filteredLeads.length === 0 && (
            <div className="py-20 text-center space-y-2">
              <p className="text-on-surface-variant font-bold">Nenhum lead encontrado</p>
              <p className="text-xs text-outline">Tente ajustar sua busca ou filtros</p>
            </div>
          )}
        </section>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-lg flex items-center justify-center transition-transform active:scale-95 z-50 pointer-events-auto"
        >
          <Plus size={28} />
        </button>

        <AddLeadModal isOpen={isModalOpen} onClose={handleCloseModal} leadToEdit={leadToEdit} />
      </main>
    </>
  );
}
