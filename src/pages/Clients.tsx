import { TopAppBar } from '../components/layout/TopAppBar';
import { useCRM } from '../hooks/useCRM';
import { Link } from 'react-router-dom';
import { ChevronRight, Building2, Mail } from 'lucide-react';

export default function Clients() {
  const { clients, loading } = useCRM();

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-5">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <TopAppBar title="Clientes" />
      <main className="mt-16 px-5 py-6 space-y-6">
        <section>
          <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 mb-6">
            <p className="text-sm text-primary font-bold">Gerenciamento de Carteira</p>
            <p className="text-xs text-on-surface-variant mt-1">Visualize seus clientes ativos e histórico de parcerias.</p>
          </div>
          
          <div className="space-y-3">
            {clients.map((client) => (
              <Link 
                key={client.id}
                to={`/clients/${client.id}`}
                className="block bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-surface-container hover:shadow-md transition-all active:scale-[0.98]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img 
                      src={client.avatar} 
                      alt={client.name} 
                      className="w-12 h-12 rounded-2xl object-cover border border-outline-variant"
                    />
                    <div className="space-y-0.5">
                      <h3 className="font-bold text-on-surface">{client.name}</h3>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-[10px] text-outline font-bold uppercase tracking-wider">
                          <Building2 size={10} /> {client.company}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-outline font-bold uppercase tracking-wider">
                          <Mail size={10} /> {client.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-outline" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
