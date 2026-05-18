import { TopAppBar } from '../components/layout/TopAppBar';
import { useParams, Link } from 'react-router-dom';
import { useCRM } from '../hooks/useCRM';
import { 
  ArrowLeft, Phone, Mail, MessageCircle, Clock, 
  FileText, PlusCircle, Upload, ChevronRight, FileCheck 
} from 'lucide-react';

export default function ClientDetail() {
  const { id } = useParams();
  const { clients, interactions } = useCRM();
  
  const client = clients.find(c => c.id === id);
  const clientInteractions = interactions.filter(i => i.clientId === id);

  if (!client) return <div>Cliente não encontrado</div>;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-surface shadow-sm border-b border-surface-container">
        <div className="flex items-center justify-between px-5 h-16 max-w-lg mx-auto">
          <div className="flex items-center gap-4">
            <Link to="/clients" className="text-on-surface-variant transition-transform active:scale-90">
              <ArrowLeft size={20} />
            </Link>
            <div className="flex flex-col">
              <h1 className="text-base font-bold text-primary leading-tight">Perfil do Cliente</h1>
              <span className="text-[10px] font-bold text-outline uppercase tracking-widest leading-none">ID: #{client.id.slice(0, 4)}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mt-16 px-5 py-6 space-y-8">
        <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-on-surface">{client.name}</h2>
              <p className="text-xs text-outline font-medium">{client.role} | {client.company}</p>
            </div>
            <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-emerald-100">
              {client.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container-low p-3.5 rounded-xl space-y-0.5">
              <p className="text-[9px] text-outline font-bold uppercase tracking-widest">Valor Previsto</p>
              <p className="text-base font-bold text-primary">
                {client.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-xl space-y-0.5">
              <p className="text-[9px] text-outline font-bold uppercase tracking-widest">Data Prevista</p>
              <p className="text-base font-bold text-on-surface">{client.expectedDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-surface-container">
            {[
              { icon: Phone, label: 'Ligar' },
              { icon: Mail, label: 'E-mail' },
              { icon: MessageCircle, label: 'WhatsApp' }
            ].map((action) => (
              <button key={action.label} className="flex flex-col items-center gap-1.5 group active:scale-95 transition-transform">
                <div className="w-10 h-10 bg-primary-container/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary-container/20 transition-colors">
                  <action.icon size={18} />
                </div>
                <span className="text-[10px] font-bold text-primary uppercase tracking-wide">{action.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-bold text-on-surface px-1">Histórico de Interações</h3>
          <div className="relative ml-4 space-y-8 before:absolute before:inset-0 before:ml-2 before:h-full before:w-0.5 before:bg-surface-container-high">
            {clientInteractions.map((item, idx) => (
              <div key={item.id} className="relative flex items-center justify-between">
                <div className="flex items-center">
                  <span className={`absolute left-0 -ml-0.5 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-surface ${idx === 0 ? 'bg-primary' : 'bg-outline-variant'}`}></span>
                  <div className="ml-8">
                    <h4 className="text-xs font-bold text-on-surface">{item.type}</h4>
                    <p className="text-[11px] text-outline font-medium">{item.content}</p>
                  </div>
                </div>
                <span className="text-[10px] text-outline font-bold">{item.date}, {item.time}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4">
          <div className="bg-surface-container-low p-5 rounded-2xl border border-surface-container">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-primary" />
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider">Notas Recentes</h4>
              </div>
              <button className="text-primary transition-transform active:scale-90"><PlusCircle size={18} /></button>
            </div>
            <div className="space-y-2">
              <div className="bg-surface-container-lowest p-3 rounded-xl text-[11px] font-medium shadow-sm leading-relaxed border border-surface-container">
                "Cliente solicitou desconto de 5% no pagamento à vista."
              </div>
              <div className="bg-surface-container-lowest p-3 rounded-xl text-[11px] font-medium shadow-sm leading-relaxed border border-surface-container text-on-surface/80">
                "Pretende expandir para filiais em 2025."
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl border border-surface-container">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileCheck size={16} className="text-primary" />
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider">Documentos</h4>
              </div>
              <button className="text-primary transition-transform active:scale-90"><Upload size={18} /></button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-surface-container-lowest p-3 rounded-xl shadow-sm border border-surface-container">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                    <FileText size={14} />
                  </div>
                  <span className="text-[11px] font-bold text-on-surface truncate max-w-[120px]">Proposta_v2.pdf</span>
                </div>
                <ChevronRight size={14} className="text-outline" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
