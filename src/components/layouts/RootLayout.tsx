import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/layouts/Sidebar';
import UserNav from './UserNav';

const RootLayout = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-end">
          <UserNav />
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
