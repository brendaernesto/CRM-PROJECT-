import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Type, Clock, FileText, LayoutGrid } from 'lucide-react';
import { TaskType, TaskStatus } from '../../types';
import { useCRM } from '../../hooks/useCRM';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task | null;
}

export function AddTaskModal({ isOpen, onClose, taskToEdit }: AddTaskModalProps) {
  const { addTask, updateTask } = useCRM();
  const [title, setTitle] = useState(taskToEdit?.title || '');
  const [type, setType] = useState<TaskType>(taskToEdit?.type || 'Call');
  const [time, setTime] = useState(taskToEdit?.time || '');
  const [description, setDescription] = useState(taskToEdit?.description || '');
  const [status, setStatus] = useState<TaskStatus>(taskToEdit?.status || 'Pendente');

  React.useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setType(taskToEdit.type);
      setTime(taskToEdit.time);
      setDescription(taskToEdit.description);
      setStatus(taskToEdit.status);
    } else {
      setTitle('');
      setType('Call');
      setTime('');
      setDescription('');
      setStatus('Pendente');
    }
  }, [taskToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskToEdit) {
      updateTask(taskToEdit.id, {
        title,
        type,
        time,
        description,
        status,
      });
    } else {
      addTask({
        title,
        type,
        time,
        description,
        status,
        date: new Date().toISOString().split('T')[0],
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
                  {taskToEdit ? 'Editar Tarefa' : 'Nova Tarefa'}
                </h3>
                <button onClick={onClose} className="p-2 hover:bg-surface-container-low rounded-xl text-outline">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                  <input 
                    required
                    placeholder="Título da Tarefa" 
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container transition-all"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <LayoutGrid className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                    <select 
                      className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container appearance-none transition-all"
                      value={type}
                      onChange={e => setType(e.target.value as TaskType)}
                    >
                      <option value="Call">Call</option>
                      <option value="Reunião">Reunião</option>
                      <option value="E-mail">E-mail</option>
                      <option value="Visita">Visita</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
                    <input 
                      required
                      type="time"
                      className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container transition-all"
                      value={time}
                      onChange={e => setTime(e.target.value)}
                    />
                  </div>
                </div>

                <div className="relative">
                  <FileText className="absolute left-4 top-4 text-outline" size={16} />
                  <textarea 
                    placeholder="Notas ou descrição..." 
                    className="w-full pl-12 pr-4 py-3.5 bg-surface-container-low border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary-container transition-all min-h-[100px]"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-on-primary py-4 rounded-2xl font-bold active:scale-95 transition-all shadow-lg shadow-primary/20 mt-4"
                >
                  {taskToEdit ? 'Salvar Alterações' : 'Agendar Tarefa'}
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
