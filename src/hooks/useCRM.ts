import { useState, useEffect } from 'react';
import { Lead, Task, Client, Interaction, TaskStatus } from '../types';
import { MOCK_LEADS, MOCK_TASKS, MOCK_CLIENTS, MOCK_INTERACTIONS } from '../constants';
import { supabaseService } from '../services/supabaseService';
import { supabase } from '../lib/supabase';

export function useCRM() {
  const [user, setUser] = useState<{ name: string; email: string; id?: string } | null>(() => {
    const saved = localStorage.getItem('crm_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [leads, setLeads] = useState<Lead[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);

  const hasSupabase = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY && import.meta.env.VITE_SUPABASE_URL !== 'MY_SUPABASE_URL';

  useEffect(() => {
    fetchData();
  }, [user]);

  async function fetchData() {
    if (!hasSupabase) {
      setLeads(JSON.parse(localStorage.getItem('crm_leads') || JSON.stringify(MOCK_LEADS)));
      setTasks(JSON.parse(localStorage.getItem('crm_tasks') || JSON.stringify(MOCK_TASKS)));
      setClients(JSON.parse(localStorage.getItem('crm_clients') || JSON.stringify(MOCK_CLIENTS)));
      setInteractions(JSON.parse(localStorage.getItem('crm_interactions') || JSON.stringify(MOCK_INTERACTIONS)));
      setLoading(false);
      return;
    }

    try {
      const [leadsData, tasksData, clientsData, interactionsData] = await Promise.all([
        supabaseService.getLeads(),
        supabaseService.getTasks(),
        supabaseService.getClients(),
        supabaseService.getInteractions()
      ]);
      setLeads(leadsData);
      setTasks(tasksData);
      setClients(clientsData);
      setInteractions(interactionsData);
    } catch (error) {
      // Fallback to mocks if tables don't exist yet or other error
      console.error('Error fetching data from Supabase, using mocks:', error);
      setLeads(MOCK_LEADS);
      setTasks(MOCK_TASKS);
      setClients(MOCK_CLIENTS);
      setInteractions(MOCK_INTERACTIONS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!hasSupabase) {
      localStorage.setItem('crm_leads', JSON.stringify(leads));
      localStorage.setItem('crm_tasks', JSON.stringify(tasks));
      localStorage.setItem('crm_clients', JSON.stringify(clients));
      localStorage.setItem('crm_interactions', JSON.stringify(interactions));
    }
  }, [leads, tasks, clients, interactions]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('crm_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('crm_user');
    }
  }, [user]);

  const login = async (email: string) => {
    // In a real app with Auth, we would use supabase.auth.signInWithPassword
    setUser({ name: 'Administrador', email, id: 'admin-id' });
  };

  const logout = () => {
    setUser(null);
  };

  const addLead = async (lead: Omit<Lead, 'id' | 'lastInteraction'>) => {
    const newLeadData = {
      ...lead,
      lastInteraction: 'Agora',
      owner_id: user?.id
    };

    if (hasSupabase) {
      try {
        const created = await supabaseService.createLead(newLeadData as any);
        setLeads([created, ...leads]);
      } catch (error) {
        console.error('Error adding lead:', error);
      }
    } else {
      const localLead: Lead = {
        ...newLeadData,
        id: crypto.randomUUID(),
        lastInteraction: 'Agora'
      };
      setLeads([localLead, ...leads]);
    }
  };

  const updateLead = async (id: string, updates: Partial<Lead>) => {
    if (hasSupabase) {
      try {
        const updated = await supabaseService.updateLead(id, updates);
        setLeads(leads.map(l => l.id === id ? updated : l));
      } catch (error) {
        console.error('Error updating lead:', error);
      }
    } else {
      setLeads(leads.map(l => l.id === id ? { ...l, ...updates } : l));
    }
  };

  const deleteLead = async (id: string) => {
    if (hasSupabase) {
      try {
        await supabaseService.deleteLead(id);
        setLeads(leads.filter(l => l.id !== id));
      } catch (error) {
        console.error('Error deleting lead:', error);
      }
    } else {
      setLeads(leads.filter(l => l.id !== id));
    }
  };

  const addTask = async (task: Omit<Task, 'id'>) => {
    const newTaskData = {
      ...task,
      owner_id: user?.id
    };

    if (hasSupabase) {
      try {
        const created = await supabaseService.createTask(newTaskData as any);
        setTasks([created, ...tasks]);
      } catch (error) {
        console.error('Error adding task:', error);
      }
    } else {
      const localTask: Task = {
        ...newTaskData,
        id: crypto.randomUUID()
      };
      setTasks([localTask, ...tasks]);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    if (hasSupabase) {
      try {
        const updated = await supabaseService.updateTask(id, updates);
        setTasks(tasks.map(t => t.id === id ? updated : t));
      } catch (error) {
        console.error('Error updating task:', error);
      }
    } else {
      setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
    }
  };

  const deleteTask = async (id: string) => {
    if (hasSupabase) {
      try {
        await supabaseService.deleteTask(id);
        setTasks(tasks.filter(t => t.id !== id));
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    } else {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const toggleTaskStatus = async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const newStatus: TaskStatus = task.status === 'Concluído' ? 'Pendente' : 'Concluído';
    await updateTask(id, { status: newStatus });
  };

  return {
    user,
    leads,
    tasks,
    clients,
    interactions,
    loading,
    login,
    logout,
    addLead,
    updateLead,
    deleteLead,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
  };
}
