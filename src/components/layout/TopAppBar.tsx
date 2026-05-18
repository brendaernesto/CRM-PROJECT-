import { Bell, LogOut } from 'lucide-react';
import { useCRM } from '../../hooks/useCRM';

interface TopAppBarProps {
  title: string;
  showBack?: boolean;
}

export function TopAppBar({ title, showBack }: TopAppBarProps) {
  const { logout } = useCRM();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface shadow-sm border-b border-surface-container">
      <div className="flex items-center justify-between px-5 h-16 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant bg-surface-container">
            <img 
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-lg font-bold text-primary tracking-tight">{title}</h1>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 active:scale-95 hover:bg-surface-container-low text-primary">
            <Bell size={20} />
          </button>
          <button 
            onClick={logout}
            className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 active:scale-95 hover:bg-error-container/20 text-outline hover:text-error"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
