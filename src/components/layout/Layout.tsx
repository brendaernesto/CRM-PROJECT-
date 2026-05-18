import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function Layout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center">
      <div className="w-full max-w-lg flex flex-col flex-1 pb-24">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
