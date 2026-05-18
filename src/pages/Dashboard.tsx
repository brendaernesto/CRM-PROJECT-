import React, { useState } from 'react';
import { TopAppBar } from '../components/layout/TopAppBar';
import { useCRM } from '../hooks/useCRM';
import { TaskCard } from '../components/ui/TaskCard';
import { AddLeadModal } from '../components/ui/AddLeadModal';
import { AddTaskModal } from '../components/ui/AddTaskModal';
import { DollarSign, UserPlus, Target, Filter, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { tasks, loading } = useCRM();
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<any>(null);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-5">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const handleEditTask = (task: any) => {
    setTaskToEdit(task);
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setTaskToEdit(null);
  };

  const stats = [
    { label: 'Novos Leads', value: '+24', trend: '↑ 12%', icon: UserPlus },
    { label: 'Meta Atingida', value: '82%', trend: '', icon: Target },
  ];

  const funnelSteps = [
    { label: 'Prospecção', value: 42, color: 'bg-primary', width: 'w-full' },
    { label: 'Qualificação', value: 28, color: 'bg-primary/80', width: 'w-[75%]' },
    { label: 'Proposta', value: 15, color: 'bg-primary/60', width: 'w-[50%]' },
    { label: 'Fechamento', value: 8, color: 'bg-primary/40', width: 'w-[30%]' },
  ];

  return (
    <>
      <TopAppBar title="SereneCRM" />
      <main className="mt-16 px-5 py-6 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-on-surface">Dashboard</h2>
          <p className="text-sm text-on-surface-variant">Bem-vindo de volta, sua meta está próxima.</p>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-primary-container text-on-primary-container p-5 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold opacity-80 uppercase tracking-widest">Vendas do mês</p>
              <p className="text-2xl font-black">R$ 142.500</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <DollarSign size={24} className="text-white" />
            </div>
          </div>
          
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-surface-container space-y-2">
              <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-primary">{stat.value}</span>
                {stat.trend && (
                  <span className="text-[9px] text-green-600 font-black bg-green-100 px-1.5 py-0.5 rounded leading-none">{stat.trend}</span>
                )}
              </div>
            </div>
          ))}
        </section>

        <section className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-on-surface">Funil de Vendas</h3>
            <Filter size={18} className="text-outline" />
          </div>
          <div className="space-y-4">
            {funnelSteps.map((step) => (
              <div key={step.label} className="flex items-center gap-4">
                <div className="w-20 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{step.label}</div>
                <div className="flex-1 bg-surface-container-low rounded-full h-8 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(step.value / 42) * 100}%` }}
                    className={`h-full ${step.color} flex items-center justify-end px-3`}
                  >
                    <span className="text-white font-bold text-[10px]">{step.value}</span>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-surface-container flex justify-around">
            <div className="text-center space-y-0.5">
              <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-widest">Conversão</p>
              <p className="font-bold text-primary">19.0%</p>
            </div>
            <div className="text-center space-y-0.5">
              <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-widest">Ticket Médio</p>
              <p className="font-bold text-primary text-sm">R$ 5.4k</p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="font-bold text-on-surface">Tarefas de Hoje</h3>
            <button className="text-xs font-bold text-primary">Ver todas</button>
          </div>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id}>
                <TaskCard task={task} onEdit={handleEditTask} />
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={() => setIsLeadModalOpen(true)}
          className="fixed right-6 bottom-24 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-lg flex items-center justify-center transition-transform duration-300 ease-out active:scale-95 group z-50 pointer-events-auto"
        >
          <Plus size={28} className="transition-transform duration-300 group-hover:rotate-90" />
        </button>

        <AddLeadModal isOpen={isLeadModalOpen} onClose={() => setIsLeadModalOpen(false)} />
        <AddTaskModal isOpen={isTaskModalOpen} onClose={handleCloseTaskModal} taskToEdit={taskToEdit} />
      </main>
    </>
  );
}
