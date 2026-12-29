import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Customizer } from './Customizer';
import { useTheme } from '../../context/ThemeContext';

export function AdminLayout() {
  const { sidebarCollapsed, dir } = useTheme();

  const paddingStyle =
    dir === 'rtl'
      ? { paddingRight: sidebarCollapsed ? '4rem' : '16.25rem' }
      : { paddingLeft: sidebarCollapsed ? '4rem' : '16.25rem' };

  return (
    <div className="min-h-screen bg-[#ecf2f9] dark:bg-[#25293c] text-[#6d6b77] dark:text-[#c5c8d8] transition-colors">
      <Sidebar />

      <div
        className="flex flex-col min-h-screen transition-[padding] duration-300 ease-in-out max-xl:!px-0"
        style={paddingStyle}
      >
        <Header />

        <main className="flex-1 p-5 sm:p-6 lg:p-7 min-w-0">
          <Outlet />
        </main>
      </div>

      <Customizer />
    </div>
  );
}
