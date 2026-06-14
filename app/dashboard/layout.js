"use client";

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

import { CustomerProvider } from '../context/CustomerContext';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.push('/login');
    } else {
      setIsLoaded(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!isLoaded) return null;

  return (
    <CustomerProvider>
      <div className="flex min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--primary-bg, #f1f4f9)' }}>
        {/* Mobile overlay */}
        {isMobileSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

      {/* Sidebar */}
      <div 
        className={`flex-col py-6 shrink-0 fixed inset-y-0 left-0 z-50 transform transition-all duration-300 ease-in-out md:relative flex ${isMobileSidebarOpen ? 'translate-x-0 w-[260px] pl-4 pr-0' : '-translate-x-full w-[260px] pl-4 pr-0'} ${isSidebarCollapsed ? 'md:w-[88px] md:pl-3 md:pr-0 md:translate-x-0' : 'md:w-[260px] md:pl-4 md:pr-0 md:translate-x-0'}`}
        style={{ backgroundColor: 'var(--primary)', color: 'white' }}
      >
        <div className={`flex items-center pb-8 pl-2 pr-4 font-bold text-white ${isSidebarCollapsed ? 'justify-center pr-3' : 'justify-between text-[1.25rem]'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="rounded-lg p-1 shrink-0 bg-white/20">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {!isSidebarCollapsed && <span className="whitespace-nowrap transition-opacity duration-300">Beverages App</span>}
          </div>
          <button onClick={() => setIsMobileSidebarOpen(false)} className="md:hidden text-white/70 hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <ul className="flex flex-col gap-2 list-none p-0 m-0">
          <li>
            <Link 
              href="/dashboard"
              onClick={() => setIsMobileSidebarOpen(false)}
              className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center pl-0' : 'gap-3 pl-4'} py-3 font-medium transition-all duration-200 cursor-pointer border-none text-left ${pathname === '/dashboard' ? 'nav-item-active' : 'text-white/70 hover:bg-white/10 hover:text-white bg-transparent rounded-lg mr-4'}`}
              title="Dashboard"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              {!isSidebarCollapsed && <span className="whitespace-nowrap transition-opacity duration-300">Dashboard</span>}
            </Link>
          </li>
          <li>
            <Link 
              href="/dashboard/customers"
              onClick={() => setIsMobileSidebarOpen(false)}
              className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center pl-0' : 'gap-3 pl-4'} py-3 font-medium transition-all duration-200 cursor-pointer border-none text-left ${pathname === '/dashboard/customers' ? 'nav-item-active' : 'text-white/70 hover:bg-white/10 hover:text-white bg-transparent rounded-lg mr-4'}`}
              title="Customer Management"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              {!isSidebarCollapsed && <span className="whitespace-nowrap transition-opacity duration-300">Customer Management</span>}
            </Link>
          </li>
          <li>
            <Link 
              href="/dashboard/appearance"
              onClick={() => setIsMobileSidebarOpen(false)}
              className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center pl-0' : 'gap-3 pl-4'} py-3 font-medium transition-all duration-200 cursor-pointer border-none text-left ${pathname === '/dashboard/appearance' ? 'nav-item-active' : 'text-white/70 hover:bg-white/10 hover:text-white bg-transparent rounded-lg mr-4'}`}
              title="Appearance"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
              {!isSidebarCollapsed && <span className="whitespace-nowrap transition-opacity duration-300">Appearance</span>}
            </Link>
          </li>
          <li>
            <Link 
              href="/dashboard/settings"
              onClick={() => setIsMobileSidebarOpen(false)}
              className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center pl-0' : 'gap-3 pl-4'} py-3 font-medium transition-all duration-200 cursor-pointer border-none text-left ${pathname === '/dashboard/settings' ? 'nav-item-active' : 'text-white/70 hover:bg-white/10 hover:text-white bg-transparent rounded-lg mr-4'}`}
              title="Settings"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
              {!isSidebarCollapsed && <span className="whitespace-nowrap transition-opacity duration-300">Settings</span>}
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">

        {/* Header */}
        <div 
          className="h-[70px] min-h-[70px] border-b border-white/10 flex items-center justify-between px-4 md:px-8 font-semibold text-white sticky top-0 z-10 transition-colors duration-300"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <div className="flex items-center gap-4">
            {/* Desktop Hamburger */}
            <button 
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="hidden md:block p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            {/* Mobile Hamburger */}
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            <div>{pathname === '/dashboard' ? 'Overview' : pathname === '/dashboard/appearance' ? 'Appearance' : pathname === '/dashboard/settings' ? 'Settings' : 'Customer Management'}</div>
          </div>
          <button
            onClick={handleLogout}
            className="bg-white text-red-500 border-none px-4 py-2 rounded-lg cursor-pointer font-medium flex items-center gap-2 transition-colors hover:bg-red-50 shadow-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 md:p-8">
          {children}
        </div>
      </div>
      </div>
    </CustomerProvider>
  );
}
