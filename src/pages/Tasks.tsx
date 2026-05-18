import React, { useState } from 'react';
import { TopAppBar } from '../components/layout/TopAppBar';
import { useCRM } from '../hooks/useCRM';
import { TaskCard } from '../components/ui/TaskCard';
import { AddTaskModal } from '../components/ui/AddTaskModal';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function Tasks() {
  const { tasks, loading } = useCRM();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<any>(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-5">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const handleEdit = (task: any) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTaskToEdit(null);
  };

  const days = [
    { label: 'SEG', value: 16 },
    { label: 'TER', value: 17 },
    { label: 'QUA', value: 18, active: true },
    { label: 'QUI', value: 19 },
    { label: 'SEX', value: 20 },
    { label: 'SAB', value: 21, weekend: true },
    { label: 'DOM', value: 22, weekend: true },
  ];

  return (
    <>
      <TopAppBar title="Calendário" />
      <main className="mt-16 px-5 py-6 space-y-8">
        <section className="bg-surface-container-lowest rounded-2xl shadow-sm p-6 border border-surface-container">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-on-surface">Outubro 2023</h2>
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((day) => (
              <div key={day.value} className="flex flex-col items-center gap-2">
                <span className={`text-[10px] font-black tracking-widest ${day.weekend ? 'text-error/60' : 'text-outline'}`}>
                  {day.label}
                </span>
                <div className={`w-10 h-10 flex items-center justify-center rounded-2xl text-sm font-bold transition-colors ${
                  day.active 
                    ? 'bg-primary-container text-on-primary-container shadow-sm' 
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}>
                  {day.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-on-surface">Agenda de Hoje</h3>
            <span className="text-[10px] font-black text-outline uppercase tracking-widest">{tasks.length} Compromissos</span>
          </div>
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id}>
                <TaskCard task={task} onEdit={handleEdit} />
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-lg flex items-center justify-center transition-transform active:scale-95 z-50 pointer-events-auto"
        >
          <Plus size={28} />
        </button>

        <AddTaskModal isOpen={isModalOpen} onClose={handleCloseModal} taskToEdit={taskToEdit} />
      </main>
    </>
  );
}
