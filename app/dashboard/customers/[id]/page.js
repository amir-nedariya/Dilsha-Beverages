"use client";

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useCustomerContext } from '../../../context/CustomerContext';

const getBottleColor = (type) => {
  if (!type) return 'bg-gray-50 text-gray-600 border-gray-200';
  if (type.includes('20L')) return 'bg-purple-50 text-purple-600 border-purple-200';
  if (type.includes('1L')) return 'bg-emerald-50 text-emerald-600 border-emerald-200';
  if (type.includes('500ml')) return 'bg-amber-50 text-amber-600 border-amber-200';
  return 'bg-blue-50 text-blue-600 border-blue-200'; // Default
};

export default function CustomerLedgerPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { customers, addRecord } = useCustomerContext();
  
  const currentCustomer = customers.find(c => c.id === parseInt(id));

  const [selectedMonth, setSelectedMonth] = useState('');
  const [todayDate, setTodayDate] = useState('');
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [ledgerForm, setLedgerForm] = useState({
    date: '',
    delivered: 0,
    emptyReturned: 0,
    payment: 0
  });

  useEffect(() => {
    if (!currentCustomer) {
      router.push('/dashboard/customers');
      return;
    }
    const d = new Date().toISOString();
    setSelectedMonth(d.slice(0, 7));
    setTodayDate(d.split('T')[0]);
  }, [currentCustomer, router]);

  if (!currentCustomer) return null;

  const filteredRecords = currentCustomer?.records?.filter(r => r.date.startsWith(selectedMonth)) || [];

  const calculateLedgerSummary = (records, rate) => {
    if (!records) return { totalDelivered: 0, totalBilled: 0, totalPaid: 0, balance: 0 };
    const totalDelivered = records.reduce((sum, r) => sum + (Number(r.delivered) || 0), 0);
    const totalBilled = totalDelivered * Number(rate);
    const totalPaid = records.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
    const balance = totalBilled - totalPaid;
    return { totalDelivered, totalBilled, totalPaid, balance };
  };

  const currentSummary = calculateLedgerSummary(filteredRecords, currentCustomer.rate);

  const handleAddRecord = (e) => {
    e.preventDefault();
    addRecord(currentCustomer.id, ledgerForm);
    setLedgerForm(prev => ({ ...prev, delivered: 0, emptyReturned: 0, payment: 0 }));
    setIsRecordModalOpen(false);
  };

  return (
    <div className="flex flex-col -m-4 md:-m-8 h-[calc(100vh-70px)] md:h-[calc(100vh-88px)] animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-white py-3 px-5 sm:py-4 sm:px-8 flex items-center shadow-sm z-10 shrink-0 border-b border-[#eaedf3] gap-4 sm:gap-6 overflow-x-auto">
        <button onClick={() => router.push('/dashboard/customers')} className="shrink-0 flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors text-[#1e2a52] shadow-sm border border-gray-200 font-bold group">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back
        </button>
        
        <div className="flex flex-nowrap items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full text-sm font-semibold text-gray-700 shadow-sm border border-gray-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            {currentCustomer.name}
          </div>
          <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full text-sm font-semibold text-gray-700 shadow-sm border border-gray-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            {currentCustomer.mobile}
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm border ${getBottleColor(currentCustomer.bottleType)}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.2 22H8.8a2 2 0 0 1-2-1.79L5 3h14l-1.81 17.21A2 2 0 0 1 15.2 22Z"></path><path d="M14.5 3v-2h-5v2"></path></svg>
            {currentCustomer.bottleType}
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-full text-sm font-bold text-emerald-700 shadow-sm border border-emerald-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            Rate: ₹{currentCustomer.rate}/L
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#f1f4f9] p-4 sm:p-8 border-x-0 border-t-0 border-b-0 border-[#eaedf3]">
        <div className="w-full mx-auto space-y-6">
          
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#eaedf3] shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <h3 className="text-[#828a9a] text-xs uppercase tracking-wider font-bold m-0 mb-2">Total Delivered</h3>
              <div className="text-3xl font-extrabold text-[#1e2a52]">{currentSummary.totalDelivered} <span className="text-sm font-semibold text-[#828a9a] lowercase">bottles</span></div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-[#eaedf3] shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-indigo-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <h3 className="text-[#828a9a] text-xs uppercase tracking-wider font-bold m-0 mb-2">Total Billed</h3>
              <div className="text-3xl font-extrabold text-[#1e2a52]">₹{currentSummary.totalBilled}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-[#eaedf3] shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-green-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <h3 className="text-[#828a9a] text-xs uppercase tracking-wider font-bold m-0 mb-2">Total Paid</h3>
              <div className="text-3xl font-extrabold text-green-600">₹{currentSummary.totalPaid}</div>
            </div>
            <div className={`bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all relative overflow-hidden group ${currentSummary.balance > 0 ? 'border-red-100' : 'border-[#eaedf3]'}`}>
              <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full opacity-50 group-hover:scale-110 transition-transform ${currentSummary.balance > 0 ? 'bg-red-50' : 'bg-gray-50'}`}></div>
              <h3 className="text-[#828a9a] text-xs uppercase tracking-wider font-bold m-0 mb-2">Pending Balance</h3>
              <div className={`text-3xl font-extrabold ${currentSummary.balance > 0 ? 'text-red-500' : 'text-[#1e2a52]'}`}>
                ₹{currentSummary.balance}
              </div>
            </div>
          </div>

          {/* Action Form & Table Grid */}
          <div className="flex flex-col gap-4">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-[#eaedf3] shadow-sm gap-4">
              <h3 className="text-lg font-bold text-[#1e2a52] m-0 shrink-0">Detailed Ledger</h3>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <input 
                  type="month" 
                  value={selectedMonth} 
                  onChange={(e) => setSelectedMonth(e.target.value)} 
                  className="bg-[#f8fafc] border border-[#eaedf3] text-[#1e2a52] font-bold rounded-lg px-4 py-2.5 text-sm outline-none focus:border-indigo-500 transition-colors shadow-sm cursor-pointer w-full sm:w-auto"
                />
                <button 
                  onClick={() => {
                    setLedgerForm(prev => ({ ...prev, date: todayDate || new Date().toISOString().split('T')[0] }));
                    setIsRecordModalOpen(true);
                  }}
                  className="text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all hover:opacity-90 flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  Add Daily Record
                </button>
              </div>
            </div>

            {/* Calendar View */}
            <div className="bg-white rounded-xl border border-[#eaedf3] shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#f8fafc] overflow-x-auto">
                <div className="min-w-[700px] pb-4 sm:pb-6">
                {/* Weekday Headers */}
                <div className="grid grid-cols-7 py-4 mb-4" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-bold text-xs sm:text-sm uppercase tracking-wider">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 sm:gap-4 px-4 sm:px-6">
                  {selectedMonth && (() => {
                    const [yearStr, monthStr] = selectedMonth.split('-');
                    const year = parseInt(yearStr, 10);
                    const month = parseInt(monthStr, 10);
                    const daysInMonth = new Date(year, month, 0).getDate();
                    const startDay = new Date(year, month - 1, 1).getDay();

                    const cells = [];

                    for (let i = 0; i < startDay; i++) {
                      cells.push(<div key={`empty-${i}`} className="hidden sm:block p-2 rounded-xl border border-transparent"></div>);
                    }

                    for (let i = 1; i <= daysInMonth; i++) {
                      const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                      const dayRecords = filteredRecords.filter(r => r.date === dateStr);
                      
                      const delivered = dayRecords.reduce((sum, r) => sum + (Number(r.delivered) || 0), 0);
                      const empty = dayRecords.reduce((sum, r) => sum + (Number(r.emptyReturned) || 0), 0);
                      const payment = dayRecords.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
                      
                      const hasData = delivered > 0 || empty > 0 || payment > 0;
                      const isToday = dateStr === todayDate;

                      cells.push(
                        <div 
                          key={i} 
                          onClick={() => {
                            setLedgerForm(prev => ({ ...prev, date: dateStr }));
                            setIsRecordModalOpen(true);
                          }}
                          className={`bg-white border rounded-xl p-2 sm:p-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all relative group cursor-pointer flex flex-col min-h-[100px] sm:min-h-[130px] ${isToday ? 'border-indigo-400 bg-indigo-50/30' : 'border-[#eaedf3] hover:border-indigo-300'}`}
                        >
                           {isToday && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 rounded-t-xl"></div>}
                           
                           <div className="flex justify-between items-start mb-2">
                             <span className={`font-extrabold text-sm sm:text-lg w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full transition-colors ${isToday ? 'bg-indigo-600 text-white shadow-md' : 'text-[#1e2a52] group-hover:text-indigo-600 group-hover:bg-indigo-50'}`}>
                               {i}
                             </span>
                             {hasData && <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>}
                           </div>
                           
                           {hasData ? (
                             <div className="flex-1 flex flex-col gap-1 sm:gap-1.5 mt-auto text-[9px] sm:text-[11px]">
                               {delivered > 0 && (
                                 <div className="flex justify-between items-center bg-blue-50/80 px-1.5 py-1 rounded border border-blue-100/50">
                                   <span className="text-blue-600/70 font-bold uppercase">Dlv</span>
                                   <span className="font-black text-blue-700">{delivered}</span>
                                 </div>
                               )}
                               {empty > 0 && (
                                 <div className="flex justify-between items-center bg-gray-50 px-1.5 py-1 rounded border border-gray-200">
                                   <span className="text-gray-500 font-bold uppercase">Emp</span>
                                   <span className="font-black text-gray-700">{empty}</span>
                                 </div>
                               )}
                               {payment > 0 && (
                                 <div className="flex justify-between items-center bg-green-50/80 px-1.5 py-1 rounded border border-green-100/50">
                                   <span className="text-green-600/70 font-bold uppercase">Paid</span>
                                   <span className="font-black text-green-700">₹{payment}</span>
                                 </div>
                               )}
                             </div>
                           ) : (
                             <div className="flex-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                               <span className="text-[10px] sm:text-xs font-bold px-2 py-1 rounded-lg border flex items-center gap-1 shadow-sm" style={{ color: 'var(--primary)', backgroundColor: 'var(--primary-bg)', borderColor: 'var(--primary-border)' }}>
                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                 Add
                               </span>
                             </div>
                           )}
                        </div>
                      );
                    }

                    return cells;
                  })()}
                </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Add Daily Record Modal */}
      {isRecordModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-[#eaedf3] flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#1e2a52] m-0">Add Daily Record</h3>
              <button onClick={() => setIsRecordModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <form onSubmit={handleAddRecord} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#1e2a52] mb-1.5">Date</label>
                <input required type="date" value={ledgerForm.date} onChange={(e) => setLedgerForm({...ledgerForm, date: e.target.value})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-1.5">Delivered (Qty)</label>
                  <input type="text" inputMode="numeric" pattern="[0-9]*" value={ledgerForm.delivered} onChange={(e) => setLedgerForm({...ledgerForm, delivered: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-blue-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-1.5">Empty Received</label>
                  <input type="text" inputMode="numeric" pattern="[0-9]*" value={ledgerForm.emptyReturned} onChange={(e) => setLedgerForm({...ledgerForm, emptyReturned: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-gray-50/50" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1e2a52] mb-1.5">Payment Received (₹)</label>
                <input type="text" inputMode="numeric" pattern="[0-9]*" value={ledgerForm.payment} onChange={(e) => setLedgerForm({...ledgerForm, payment: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-green-50/50" />
              </div>
              
              <div className="flex items-center justify-end gap-3 pt-5 border-t border-[#eaedf3] mt-6">
                <button type="button" onClick={() => setIsRecordModalOpen(false)} className="px-5 py-2.5 rounded-lg font-medium text-[#828a9a] hover:bg-[#f1f5ff] hover:text-[#1e2a52] transition-colors">Cancel</button>
                <button 
                  type="submit" 
                  className="text-white px-6 py-2.5 rounded-lg font-semibold shadow-md transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
