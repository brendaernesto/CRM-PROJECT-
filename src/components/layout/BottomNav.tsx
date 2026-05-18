import { useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, Filter, Users, CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/leads', label: 'Leads', icon: Filter },
    { path: '/clients', label: 'Clientes', icon: Users },
    { path: '/tasks', label: 'Tarefas', icon: CalendarDays },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-surface-container-lowest shadow-[0_-1px_3px_rgba(0,0,0,0.05)] border-t border-surface-container">
      <div className="flex justify-around items-center h-[64px] pb-safe max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center justify-center px-4 py-1 transition-all duration-300 ease-out active:scale-90 ${
                isActive ? 'text-on-primary-container' : 'text-secondary'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-primary-container rounded-full mx-2 my-1"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon size={20} className={`relative z-10 mb-0.5 ${isActive ? 'fill-current' : ''}`} />
              <span className="relative z-10 text-[10px] font-semibold tracking-wide uppercase">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
