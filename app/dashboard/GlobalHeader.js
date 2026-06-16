"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useCustomerContext } from '../context/CustomerContext';

export default function GlobalHeader({ isSidebarCollapsed, setIsSidebarCollapsed, setIsMobileSidebarOpen, handleLogout }) {
  const pathname = usePathname();
  const router = useRouter();
  const { customers } = useCustomerContext();

  let titleContent = null;

  if (pathname.startsWith('/dashboard/customers/')) {
    const id = pathname.split('/').pop();
    const customer = customers.find(c => c.id.toString() === id);
    if (customer) {
      titleContent = (
        <div className="flex flex-nowrap items-center gap-2 sm:gap-3 shrink-0 overflow-x-auto text-sm w-full no-scrollbar">
           <button onClick={() => router.push('/dashboard/customers')} className="shrink-0 flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-white font-bold group border border-white/10">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
             Back
           </button>
           <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full font-semibold border border-white/10 whitespace-nowrap">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
             {customer.name}
           </div>
           <div className="hidden sm:flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full font-semibold border border-white/10 whitespace-nowrap">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
             {customer.mobile}
           </div>
           <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold bg-white/10 border border-white/20 whitespace-nowrap text-purple-100">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70"><path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 3h14l-1.81 17.21A2 2 0 0 1 15.2 22Z"></path><path d="M14.5 3v-2h-5v2"></path></svg>
             {customer.bottleType}
           </div>
           <div className="hidden md:flex items-center gap-1.5 bg-[#10b981]/20 px-3 py-1.5 rounded-full font-bold border border-[#10b981]/30 text-[#a7f3d0] whitespace-nowrap">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><path d="M6 3h12"></path><path d="M6 8h12"></path><path d="M6 13l8.5 8"></path><path d="M6 13h3c3.66 0 6.66-2 6.66-5S12.66 3 9 3H6"></path></svg>
             Rate: ₹{customer.rate}/L
           </div>
        </div>
      );
    }
  }

  if (!titleContent) {
    const pageTitle = pathname === '/dashboard' ? 'Overview' : 
                      pathname === '/dashboard/appearance' ? 'Appearance' : 
                      pathname === '/dashboard/settings' ? 'Settings' : 
                      pathname === '/dashboard/daily-entry' ? 'Daily Bulk Entry' :
                      'Customer Management';
    titleContent = <div className="truncate shrink-0 text-lg font-bold">{pageTitle}</div>;
  }

  return (
    <div 
      className="h-[70px] min-h-[70px] border-b border-white/10 flex items-center justify-between px-4 md:px-6 font-semibold text-white sticky top-0 z-10 transition-colors duration-300"
      style={{ backgroundColor: 'var(--primary)' }}
    >
      <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
        {/* Desktop Hamburger */}
        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="hidden md:block p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors shrink-0"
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
          className="md:hidden p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors shrink-0 -ml-2"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        
        {/* Dynamic Title / Customer Info */}
        {titleContent}
      </div>

      <button
        onClick={handleLogout}
        className="bg-white text-red-500 border-none px-3 py-2 sm:px-4 sm:py-2 rounded-lg cursor-pointer font-medium flex items-center gap-2 transition-colors hover:bg-red-50 shadow-sm ml-4 shrink-0"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
        <span className="hidden sm:inline">Logout</span>
      </button>
    </div>
  );
}
