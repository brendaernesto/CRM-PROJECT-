import React from 'react';
import { Phone, Video, Send, AlertCircle, Calendar, Trash2, CheckCircle, Edit2 } from 'lucide-react';
import { Task } from '../../types';
import { useCRM } from '../../hooks/useCRM';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const { toggleTaskStatus, deleteTask } = useCRM();
  const Icon = task.type === 'Call' ? Phone : task.type === 'Reunião' ? Video : Send;
  const isUrgent = task.status === 'Urgente';
  const isCompleted = task.status === 'Concluído';

  return (
    <div className={`bg-surface-container-lowest p-4 rounded-xl border-l-4 shadow-sm flex items-center justify-between transition-all group ${
      isCompleted ? 'opacity-50 border-l-outline grayscale' :
      isUrgent ? 'border-l-error' : task.type === 'Reunião' ? 'border-l-primary' : 'border-l-outline-variant'
    }`}>
      <div className="flex items-center gap-3">
        <button 
          onClick={() => toggleTaskStatus(task.id)}
          className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isCompleted ? 'bg-primary border-primary text-white' : 'border-outline-variant text-transparent hover:border-primary'
          }`}
        >
          <CheckCircle size={14} className="fill-current" />
        </button>
        <div className="flex flex-col gap-1">
          <span className={`text-[11px] font-bold uppercase flex items-center gap-1 ${
            isCompleted ? 'text-outline' : isUrgent ? 'text-error' : 'text-primary'
          }`}>
            {isUrgent ? <AlertCircle size={12} /> : <Calendar size={12} />}
            {isUrgent ? 'Urgente' : task.time}
          </span>
          <h4 className={`font-semibold text-on-surface text-sm ${isCompleted ? 'line-through' : ''}`}>{task.title}</h4>
          <span className="text-xs text-on-surface-variant line-clamp-1">{task.description}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0 ml-3">
        <div className="w-10 h-10 bg-surface-container-low rounded-full flex items-center justify-center text-primary group-hover:scale-90 transition-transform">
          <Icon size={18} />
        </div>
        <button 
          onClick={() => onEdit?.(task)}
          className="w-10 h-10 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-container/20 rounded-full"
        >
          <Edit2 size={18} />
        </button>
        <button 
          onClick={() => deleteTask(task.id)}
          className="w-10 h-10 flex items-center justify-center text-error opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error-container/20 rounded-full"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
