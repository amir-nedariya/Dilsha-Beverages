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

const availableBottleTypes = [
  { type: '20L Jar', rate: 40 },
  { type: '1L Water Bottle', rate: 15 },
  { type: '500ml Water Bottle', rate: 10 },
  { type: '10L Jar', rate: 25 },
];

export default function CustomerLedgerPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const { customers, addRecord, updateRecord, deleteRecord } = useCustomerContext();
  
  const currentCustomer = customers.find(c => c.id === parseInt(id));

  const [selectedMonth, setSelectedMonth] = useState('');
  const [todayDate, setTodayDate] = useState('');
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteRecordModalOpen, setIsDeleteRecordModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [deleteInput, setDeleteInput] = useState('');
  const [deleteCode, setDeleteCode] = useState('');
  const [ledgerForm, setLedgerForm] = useState({
    date: '',
    bottleType: '',
    rate: '',
    delivered: '',
    emptyReturned: '',
    payment: ''
  });
  const [historyView, setHistoryView] = useState('grid');

  useEffect(() => {
    if (!currentCustomer) {
      router.push('/dashboard/customers');
      return;
    }
    const d = new Date().toISOString();
    setTimeout(() => {
      setSelectedMonth(d.slice(0, 7));
      setTodayDate(d.split('T')[0]);
    }, 0);
  }, [currentCustomer, router]);

  const handlePrevMonth = () => {
    if (!selectedMonth) return;
    const date = new Date(selectedMonth + '-01');
    date.setMonth(date.getMonth() - 1);
    setSelectedMonth(date.toISOString().slice(0, 7));
  };

  const handleNextMonth = () => {
    if (!selectedMonth) return;
    const date = new Date(selectedMonth + '-01');
    date.setMonth(date.getMonth() + 1);
    setSelectedMonth(date.toISOString().slice(0, 7));
  };

  if (!currentCustomer) return null;

  const filteredRecords = currentCustomer?.records?.filter(r => r.date.startsWith(selectedMonth)) || [];

  const calculateLedgerSummary = (records) => {
    if (!records) return { totalDelivered: 0, totalBilled: 0, totalPaid: 0, balance: 0 };
    const totalDelivered = records.reduce((sum, r) => sum + (Number(r.delivered) || 0), 0);
    const totalBilled = records.reduce((sum, r) => {
      const recordRate = r.rate !== undefined ? Number(r.rate) : Number(currentCustomer.rate);
      return sum + ((Number(r.delivered) || 0) * recordRate);
    }, 0);
    const totalPaid = records.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
    const balance = totalBilled - totalPaid;
    return { totalDelivered, totalBilled, totalPaid, balance };
  };

  const currentSummary = calculateLedgerSummary(filteredRecords);

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (currentRecord) {
      updateRecord(currentCustomer.id, currentRecord.id, ledgerForm);
    } else {
      addRecord(currentCustomer.id, ledgerForm);
    }
    setLedgerForm({ date: todayDate || new Date().toISOString().split('T')[0], bottleType: currentCustomer.bottleType, rate: currentCustomer.rate, delivered: '', emptyReturned: '', payment: '' });
    setIsRecordModalOpen(false);
    setCurrentRecord(null);
  };

  const openEditRecordModal = (record) => {
    setCurrentRecord(record);
    setLedgerForm({
      date: record.date,
      bottleType: record.bottleType || currentCustomer.bottleType,
      rate: record.rate !== undefined ? record.rate : currentCustomer.rate,
      delivered: record.delivered || '',
      emptyReturned: record.emptyReturned || '',
      payment: record.payment || ''
    });
    setIsRecordModalOpen(true);
  };

  const openDeleteRecordModal = (record) => {
    setRecordToDelete(record);
    setDeleteCode(Math.floor(1000 + Math.random() * 9000).toString());
    setDeleteInput('');
    setIsDeleteRecordModalOpen(true);
  };

  const confirmDeleteRecord = () => {
    if (recordToDelete && deleteInput === deleteCode) {
      deleteRecord(currentCustomer.id, recordToDelete.id);
      setIsDeleteRecordModalOpen(false);
      setRecordToDelete(null);
    }
  };

  return (
    <div className="flex flex-col -m-4 md:-m-8 h-[calc(100vh-70px)] md:h-[calc(100vh-88px)] animate-in fade-in duration-300">
      {/* Content Area (Header moved to global layout) */}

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
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
              {/* Left Side: View Toggle */}
              <div className="flex bg-white border border-[#eaedf3] p-1 rounded-xl h-11 w-full sm:w-auto shadow-sm shrink-0">
                <button onClick={() => setHistoryView('list')} title="List View" className={`flex-1 sm:flex-none px-4 h-full text-sm font-semibold rounded-lg transition-all flex justify-center items-center ${historyView === 'list' ? 'text-white shadow-sm' : 'text-[#828a9a] hover:text-[#1e2a52]'}`} style={historyView === 'list' ? { backgroundColor: 'var(--primary)' } : {}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                </button>
                <button onClick={() => setHistoryView('grid')} title="Grid View" className={`flex-1 sm:flex-none px-4 h-full text-sm font-semibold rounded-lg transition-all flex justify-center items-center ${historyView === 'grid' ? 'text-white shadow-sm' : 'text-[#828a9a] hover:text-[#1e2a52]'}`} style={historyView === 'grid' ? { backgroundColor: 'var(--primary)' } : {}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                </button>
              </div>

              {/* Right Side: Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button onClick={handlePrevMonth} title="Previous Month" className="h-11 w-11 flex-shrink-0 flex items-center justify-center bg-white border border-[#eaedf3] rounded-xl text-[#828a9a] hover:text-[#1e2a52] hover:bg-gray-50 transition-colors shadow-sm">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  </button>
                  <input 
                    type="month" 
                    value={selectedMonth} 
                    onChange={(e) => setSelectedMonth(e.target.value)} 
                    className="h-11 bg-white border border-[#eaedf3] text-[#1e2a52] font-semibold rounded-xl px-4 text-sm outline-none theme-input shadow-sm cursor-pointer w-full transition-all"
                  />
                  <button onClick={handleNextMonth} title="Next Month" className="h-11 w-11 flex-shrink-0 flex items-center justify-center bg-white border border-[#eaedf3] rounded-xl text-[#828a9a] hover:text-[#1e2a52] hover:bg-gray-50 transition-colors shadow-sm">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                </div>
                <button 
                  onClick={() => router.push(`/dashboard/customers/${currentCustomer.id}/invoice?month=${selectedMonth}`)}
                  className="h-11 bg-[#f0f5ff] text-[#4f46e5] hover:bg-[#e0e7ff] border border-[#c7d2fe] px-5 rounded-xl font-bold shadow-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  ({new Date(selectedMonth + '-01').toLocaleString('default', { month: 'short', year: 'numeric' })})
                </button>
                <button 
                  onClick={() => {
                    setCurrentRecord(null);
                    setLedgerForm({ 
                      date: todayDate || new Date().toISOString().split('T')[0],
                      bottleType: currentCustomer.bottleType,
                      rate: currentCustomer.rate,
                      delivered: '',
                      emptyReturned: '',
                      payment: ''
                    });
                    setIsRecordModalOpen(true);
                  }}
                  className="h-11 text-white px-6 rounded-xl font-semibold shadow-md transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  Add Daily Record
                </button>
              </div>
            </div>

            {historyView === 'grid' ? (
              /* Calendar View */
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
                      
                      const deliveriesByType = dayRecords.reduce((acc, r) => {
                        if (Number(r.delivered) > 0) {
                          const type = r.bottleType || currentCustomer.bottleType || 'Bottle';
                          acc[type] = (acc[type] || 0) + Number(r.delivered);
                        }
                        return acc;
                      }, {});
                      
                      const emptiesByType = dayRecords.reduce((acc, r) => {
                        if (Number(r.emptyReturned) > 0) {
                          const type = r.bottleType || currentCustomer.bottleType || 'Bottle';
                          acc[type] = (acc[type] || 0) + Number(r.emptyReturned);
                        }
                        return acc;
                      }, {});
                      
                      const payment = dayRecords.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
                      
                      const hasData = Object.keys(deliveriesByType).length > 0 || Object.keys(emptiesByType).length > 0 || payment > 0;
                      const isToday = dateStr === todayDate;

                      cells.push(
                        <div 
                          key={i} 
                          onClick={() => {
                            setCurrentRecord(null);
                            setLedgerForm({ 
                              date: dateStr,
                              bottleType: currentCustomer.bottleType,
                              rate: currentCustomer.rate,
                              delivered: '',
                              emptyReturned: '',
                              payment: ''
                            });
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
                                {Object.entries(deliveriesByType).map(([type, qty]) => (
                                  <div key={`dlv-${type}`} className="flex justify-between items-center bg-blue-50/80 px-1.5 py-1 rounded border border-blue-100/50" title={`Delivered: ${type}`}>
                                    <span className="text-blue-600/80 font-bold uppercase truncate max-w-[65%] text-[8px] sm:text-[10px]">{type.replace(' Water Bottle', '').replace(' Jar', '')} (D)</span>
                                    <span className="font-black text-blue-700">{qty}</span>
                                  </div>
                                ))}
                                {Object.entries(emptiesByType).map(([type, qty]) => (
                                  <div key={`emp-${type}`} className="flex justify-between items-center bg-gray-50 px-1.5 py-1 rounded border border-gray-200" title={`Empty: ${type}`}>
                                    <span className="text-gray-500 font-bold uppercase truncate max-w-[65%] text-[8px] sm:text-[10px]">{type.replace(' Water Bottle', '').replace(' Jar', '')} (E)</span>
                                    <span className="font-black text-gray-700">{qty}</span>
                                  </div>
                                ))}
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

            ) : (
              /* Transaction History Table */
              <div className="bg-white rounded-xl border border-[#eaedf3] shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 sm:p-5 border-b border-[#eaedf3]">
                  <h3 className="text-lg font-bold text-[#1e2a52] m-0">Transaction History ({selectedMonth})</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                        <th className="py-3 px-6 font-bold text-sm">Date</th>
                        <th className="py-3 px-6 font-bold text-sm">Bottle Type</th>
                        <th className="py-3 px-6 font-bold text-sm text-center">Rate</th>
                        <th className="py-3 px-6 font-bold text-sm text-center">Delivered</th>
                        <th className="py-3 px-6 font-bold text-sm text-center">Empty</th>
                        <th className="py-3 px-6 font-bold text-sm text-center">Payment</th>
                        <th className="py-3 px-6 font-bold text-sm text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.length > 0 ? [...filteredRecords].sort((a,b) => new Date(b.date) - new Date(a.date)).map(record => (
                        <tr key={record.id} className="border-b border-[#eaedf3] hover:bg-[#f8fafc] transition-colors">
                          <td className="py-3 px-6 font-semibold text-[#1e2a52]">{record.date}</td>
                          <td className="py-3 px-6">
                             <span className={`px-2 py-1 rounded-md text-xs font-semibold ${getBottleColor(record.bottleType || currentCustomer.bottleType)}`}>{record.bottleType || currentCustomer.bottleType || '-'}</span>
                          </td>
                          <td className="py-3 px-6 text-[#1e2a52] font-medium text-center text-sm">
                             ₹{record.rate !== undefined ? record.rate : currentCustomer.rate}
                          </td>
                          <td className="py-3 px-6 text-center text-blue-600 font-bold">{record.delivered || '-'}</td>
                          <td className="py-3 px-6 text-center text-gray-500 font-bold">{record.emptyReturned || '-'}</td>
                          <td className="py-3 px-6 text-center text-green-600 font-bold">{record.payment ? `₹${record.payment}` : '-'}</td>
                          <td className="py-3 px-6 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => openEditRecordModal(record)} className="p-1.5 rounded-lg transition-colors hover:opacity-80" style={{ color: 'var(--primary)', backgroundColor: 'var(--primary-bg)' }} title="Edit">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 9.5-9.5z"></path></svg>
                              </button>
                              <button onClick={() => openDeleteRecordModal(record)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      )) : (
                        <tr><td colSpan="7" className="py-8 text-center text-[#828a9a]">No records found for this month.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Add Daily Record Modal */}
      {isRecordModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-[#eaedf3] flex items-center justify-between shrink-0">
              <h3 className="text-xl font-bold text-[#1e2a52] m-0">{currentRecord ? 'Edit Daily Record' : 'Add Daily Record'}</h3>
              <button onClick={() => setIsRecordModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <form onSubmit={handleAddRecord} className="flex flex-col overflow-hidden">
              <div className="p-6 space-y-5 overflow-y-auto theme-scrollbar">
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Date <span className="text-red-500">*</span></label>
                  <input required type="date" value={ledgerForm.date} onChange={(e) => setLedgerForm({...ledgerForm, date: e.target.value})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Bottle Type</label>
                    <select 
                      value={ledgerForm.bottleType} 
                      onChange={(e) => {
                        const selectedType = e.target.value;
                        const selectedBottle = availableBottleTypes.find(b => b.type === selectedType);
                        setLedgerForm({...ledgerForm, bottleType: selectedType, rate: selectedBottle ? selectedBottle.rate : ledgerForm.rate});
                      }} 
                      className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all appearance-none"
                      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 12px center', backgroundRepeat: 'no-repeat', backgroundSize: '16px' }}
                    >
                    {availableBottleTypes.map(bottle => (
                      <option key={bottle.type} value={bottle.type}>{bottle.type}</option>
                    ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Rate (₹)</label>
                    <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={ledgerForm.rate} onChange={(e) => setLedgerForm({...ledgerForm, rate: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all bg-[#f8fafc]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Delivered (Qty)</label>
                    <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={ledgerForm.delivered} onChange={(e) => setLedgerForm({...ledgerForm, delivered: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Empty Received</label>
                    <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={ledgerForm.emptyReturned} onChange={(e) => setLedgerForm({...ledgerForm, emptyReturned: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Payment Received (₹)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
                    <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={ledgerForm.payment} onChange={(e) => setLedgerForm({...ledgerForm, payment: e.target.value.replace(/[^0-9]/g, '')})} className="w-full border border-[#eaedf3] rounded-xl p-3 pl-8 text-sm outline-none theme-input transition-all" />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-[#eaedf3] shrink-0">
                <button type="button" onClick={() => setIsRecordModalOpen(false)} className="px-5 py-2.5 rounded-lg font-medium text-[#828a9a] hover:bg-gray-100 transition-colors">Cancel</button>
                <button 
                  type="submit" 
                  className="text-white px-6 py-2.5 rounded-lg font-semibold shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  {currentRecord ? 'Update Record' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Record Confirmation Modal */}
      {isDeleteRecordModalOpen && recordToDelete && (
        <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-[420px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-5 flex items-center justify-between border-b border-[#eaedf3]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </div>
                <h3 className="text-lg font-bold text-[#1e2a52] m-0">Delete Record</h3>
              </div>
              <button onClick={() => setIsDeleteRecordModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <div className="p-6">
              <p className="text-[#64748b] text-[15px] leading-relaxed m-0 mb-4">
                Are you sure you want to delete this record for <strong className="font-semibold text-[#1e2a52]">{recordToDelete.date}</strong>? This action is <strong className="font-semibold text-[#1e2a52]">permanent</strong> and cannot be undone.<br />
                Type <strong className="font-bold text-red-500">{deleteCode}</strong> to confirm.
              </p>
              <input
                type="text"
                value={deleteInput}
                onChange={(e) => setDeleteInput(e.target.value)}
                placeholder={`Type ${deleteCode} to confirm`}
                className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all placeholder-[#b0b6c4]"
              />
            </div>

            <div className="bg-[#f8fafc] p-4 sm:px-6 flex items-center justify-end gap-3 border-t border-[#eaedf3]">
              <button
                onClick={() => setIsDeleteRecordModalOpen(false)}
                className="px-5 py-2.5 rounded-lg font-semibold text-[#64748b] bg-white border border-[#eaedf3] shadow-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteRecord}
                disabled={deleteInput !== deleteCode}
                className={`px-6 py-2.5 rounded-lg font-semibold shadow-sm transition-colors ${deleteInput === deleteCode ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-[#fee2e2] text-[#fca5a5] cursor-not-allowed'}`}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
