"use client";

import { useState } from 'react';

const initialCustomers = [
  { 
    id: 1, name: 'Rahul Sharma', mobile: '+91 9876543210', email: 'rahul@example.com', address: '123 Main St, Mumbai', bottleType: '20 Liters', rate: 40, 
    records: [
      { id: 101, date: '2026-06-01', delivered: 2, emptyReturned: 2, payment: 0 },
      { id: 102, date: '2026-06-05', delivered: 3, emptyReturned: 2, payment: 0 },
      { id: 103, date: '2026-06-10', delivered: 0, emptyReturned: 0, payment: 200 }
    ] 
  },
  { id: 2, name: 'Priya Patel', mobile: '+91 8765432109', email: 'priya@example.com', address: '456 Park Ave, Delhi', bottleType: '1 Liter', rate: 15, records: [] },
  { id: 3, name: 'Amit Kumar', mobile: '+91 7654321098', email: 'amit@example.com', address: '789 Link Rd, Bangalore', bottleType: '20 Liters', rate: 35, records: [] },
];

export default function CustomerManagement() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLedgerOpen, setIsLedgerOpen] = useState(false);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [deleteInput, setDeleteInput] = useState('');
  const [deleteCode, setDeleteCode] = useState('');
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  
  // Form state
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', address: '', bottleType: '20 Liters', rate: ''
  });

  const [ledgerForm, setLedgerForm] = useState({
    date: new Date().toISOString().split('T')[0],
    delivered: 0,
    emptyReturned: 0,
    payment: 0
  });

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.mobile.includes(searchQuery)
  );

  const openAddModal = () => {
    setCurrentCustomer(null);
    setFormData({ name: '', mobile: '', email: '', address: '', bottleType: '20 Liters', rate: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (customer) => {
    setCurrentCustomer(customer);
    setFormData(customer);
    setIsModalOpen(true);
  };

  const openLedgerModal = (customer) => {
    setCurrentCustomer(customer);
    setSelectedMonth(new Date().toISOString().slice(0, 7));
    setLedgerForm({ date: new Date().toISOString().split('T')[0], delivered: 0, emptyReturned: 0, payment: 0 });
    setIsLedgerOpen(true);
  };

  const openDeleteModal = (customer) => {
    setCustomerToDelete(customer);
    setDeleteCode(Math.floor(1000 + Math.random() * 9000).toString());
    setDeleteInput('');
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteInput === deleteCode && customerToDelete) {
      setCustomers(customers.filter(c => c.id !== customerToDelete.id));
      setIsDeleteModalOpen(false);
      setCustomerToDelete(null);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if(currentCustomer) {
      setCustomers(customers.map(c => c.id === currentCustomer.id ? { ...formData, id: c.id, records: c.records } : c));
    } else {
      setCustomers([...customers, { ...formData, id: Date.now(), records: [] }]);
    }
    setIsModalOpen(false);
  };

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (!currentCustomer) return;
    
    const newRecord = {
      id: Date.now(),
      date: ledgerForm.date,
      delivered: Number(ledgerForm.delivered) || 0,
      emptyReturned: Number(ledgerForm.emptyReturned) || 0,
      payment: Number(ledgerForm.payment) || 0
    };

    const updatedCustomers = customers.map(c => {
      if (c.id === currentCustomer.id) {
        return { 
          ...c, 
          records: [...(c.records || []), newRecord].sort((a,b) => new Date(b.date) - new Date(a.date)) 
        };
      }
      return c;
    });

    setCustomers(updatedCustomers);
    setCurrentCustomer(updatedCustomers.find(c => c.id === currentCustomer.id));
    
    // Reset form for next entry
    setLedgerForm(prev => ({ ...prev, delivered: 0, emptyReturned: 0, payment: 0 }));
    setIsRecordModalOpen(false);
  };

  const filteredRecords = currentCustomer?.records?.filter(r => r.date.startsWith(selectedMonth)) || [];

  const calculateLedgerSummary = (records, rate) => {
    if (!records) return { totalDelivered: 0, totalBilled: 0, totalPaid: 0, balance: 0 };
    
    const totalDelivered = records.reduce((sum, r) => sum + (Number(r.delivered) || 0), 0);
    const totalBilled = totalDelivered * Number(rate);
    const totalPaid = records.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
    const balance = totalBilled - totalPaid;
    
    return { totalDelivered, totalBilled, totalPaid, balance };
  };

  const currentSummary = calculateLedgerSummary(filteredRecords, currentCustomer?.rate);

  return (
    <div className="flex flex-col gap-6 relative">
      
      {/* Header, Search & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-[#1e2a52] m-0 whitespace-nowrap">Customer Management</h2>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Search */}
          <div className="bg-white px-4 py-2.5 rounded-lg border border-[#eaedf3] shadow-sm flex items-center gap-3 w-full sm:w-[300px]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#828a9a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              placeholder="Search customers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-[#1e2a52] placeholder-[#828a9a] text-sm"
            />
          </div>

          {/* Add Button */}
          <button 
            onClick={openAddModal}
            className="text-white px-5 py-2.5 rounded-lg font-medium shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            + Add New Customer
          </button>
        </div>
      </div>

      {/* Customer List */}
      <div className="bg-white rounded-xl border border-[#eaedf3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                <th className="py-4 px-6 font-medium text-sm">Customer Info</th>
                <th className="py-4 px-6 font-medium text-sm">Contact</th>
                <th className="py-4 px-6 font-medium text-sm">Bottle Type</th>
                <th className="py-4 px-6 font-medium text-sm">Rate (₹)</th>
                <th className="py-4 px-6 font-medium text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? filteredCustomers.map(customer => (
                <tr key={customer.id} className="border-b border-[#eaedf3] hover:bg-[#f8fafc] transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-semibold text-[#1e2a52]">{customer.name}</div>
                    <div className="text-xs text-[#828a9a] mt-1 line-clamp-1">{customer.address}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-[#1e2a52] text-sm">{customer.mobile}</div>
                    <div className="text-xs text-[#828a9a] mt-1">{customer.email}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-semibold">{customer.bottleType}</span>
                  </td>
                  <td className="py-4 px-6 text-[#1e2a52] font-medium">
                    ₹{customer.rate}/L
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openLedgerModal(customer)} className="px-3 py-1.5 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1 hover:opacity-80" style={{ backgroundColor: 'var(--primary-bg)', color: 'var(--primary)' }} title="Monthly Record">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        Ledger
                      </button>
                      <button onClick={() => openEditModal(customer)} className="p-1.5 rounded-lg transition-colors hover:opacity-80" style={{ color: 'var(--primary)', backgroundColor: 'var(--primary-bg)' }} title="Edit">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 9.5-9.5z"></path></svg>
                      </button>
                      <button onClick={() => openDeleteModal(customer)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-[#828a9a]">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Customer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-[#eaedf3] flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#1e2a52] m-0">{currentCustomer ? 'Edit Customer' : 'Add New Customer'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-2">Full Name</label>
                  <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="Enter name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-2">Mobile Number</label>
                  <input required type="text" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="+91 0000000000" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#1e2a52] mb-2">Email Address</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="email@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#1e2a52] mb-2">Full Address</label>
                  <textarea required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none h-24" placeholder="Enter full delivery address"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-2">Bottle Type</label>
                  <select value={formData.bottleType} onChange={(e) => setFormData({...formData, bottleType: e.target.value})} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all bg-white">
                    <option>20 Liters</option>
                    <option>10 Liters</option>
                    <option>1 Liter</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-2">Rate (₹) / Liter</label>
                  <input required type="number" value={formData.rate} onChange={(e) => setFormData({...formData, rate: e.target.value})} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="e.g. 40" />
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#eaedf3]">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-lg font-medium text-[#828a9a] hover:bg-gray-100 transition-colors">Cancel</button>
                <button 
                  type="submit" 
                  className="text-white px-5 py-2.5 rounded-lg font-medium shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  {currentCustomer ? 'Update Customer' : 'Save Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Monthly Ledger Full-Screen Modal */}
      {isLedgerOpen && currentCustomer && (
        <div className="fixed inset-0 bg-white z-[100] flex flex-col overflow-hidden animate-in fade-in duration-300">
          {/* Header */}
          <div className="text-white p-5 sm:p-8 flex items-center justify-between shadow-lg z-10 shrink-0 border-b border-white/10" style={{ backgroundColor: 'var(--primary)' }}>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold m-0 tracking-tight">
                  Customer Ledger
                </h2>
              </div>
              <p className="text-indigo-200 m-0 text-sm sm:text-base font-medium flex items-center gap-2">
                <span className="text-white">{currentCustomer.name}</span> • {currentCustomer.mobile} • <span className="bg-indigo-500/30 px-2 py-0.5 rounded text-white text-xs">Rate: ₹{currentCustomer.rate}/L</span>
              </p>
            </div>
            <div className="flex items-center gap-4">
              <input 
                type="month" 
                value={selectedMonth} 
                onChange={(e) => setSelectedMonth(e.target.value)} 
                className="bg-white/10 border border-white/20 text-white rounded-lg px-3 py-1.5 text-sm outline-none focus:bg-white/20 transition-colors [color-scheme:dark]"
              />
              <button onClick={() => setIsLedgerOpen(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#f1f4f9] p-4 sm:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
              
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
                
                <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-[#eaedf3] shadow-sm">
                  <h3 className="text-lg font-bold text-[#1e2a52] m-0">Detailed Ledger</h3>
                  <button 
                    onClick={() => {
                      setLedgerForm(prev => ({ ...prev, date: new Date().toISOString().split('T')[0] }));
                      setIsRecordModalOpen(true);
                    }}
                    className="text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all hover:opacity-90 flex items-center gap-2"
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Add Daily Record
                  </button>
                </div>

                {/* Calendar View */}
                <div className="bg-white rounded-xl border border-[#eaedf3] shadow-sm overflow-hidden flex flex-col">
                  <div className="p-4 sm:p-6 bg-[#f8fafc]">
                    
                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 gap-2 sm:gap-4 mb-2">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center font-extrabold text-[#828a9a] text-xs sm:text-sm uppercase tracking-wider">
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-2 sm:gap-4">
                      {(() => {
                        const [yearStr, monthStr] = selectedMonth.split('-');
                        const year = parseInt(yearStr, 10);
                        const month = parseInt(monthStr, 10);
                        const daysInMonth = new Date(year, month, 0).getDate();
                        const startDay = new Date(year, month - 1, 1).getDay();

                        const cells = [];

                        // Empty cells for days before the 1st of the month
                        for (let i = 0; i < startDay; i++) {
                          cells.push(<div key={`empty-${i}`} className="hidden sm:block p-2 rounded-xl border border-transparent"></div>);
                        }

                        // Cells for each day of the month
                        for (let i = 1; i <= daysInMonth; i++) {
                          const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                          const dayRecords = filteredRecords.filter(r => r.date === dateStr);
                          
                          const delivered = dayRecords.reduce((sum, r) => sum + (Number(r.delivered) || 0), 0);
                          const empty = dayRecords.reduce((sum, r) => sum + (Number(r.emptyReturned) || 0), 0);
                          const payment = dayRecords.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
                          const billed = delivered * Number(currentCustomer.rate);
                          
                          const hasData = delivered > 0 || empty > 0 || payment > 0;
                          const isToday = dateStr === new Date().toISOString().split('T')[0];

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
      )}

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
                  <input type="number" min="0" value={ledgerForm.delivered} onChange={(e) => setLedgerForm({...ledgerForm, delivered: e.target.value})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-blue-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e2a52] mb-1.5">Empty Received</label>
                  <input type="number" min="0" value={ledgerForm.emptyReturned} onChange={(e) => setLedgerForm({...ledgerForm, emptyReturned: e.target.value})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-gray-50/50" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1e2a52] mb-1.5">Payment Received (₹)</label>
                <input type="number" min="0" value={ledgerForm.payment} onChange={(e) => setLedgerForm({...ledgerForm, payment: e.target.value})} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-green-50/50" />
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

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && customerToDelete && (
        <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-[420px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="p-5 flex items-center justify-between border-b border-[#eaedf3]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </div>
                <h3 className="text-lg font-bold text-[#1e2a52] m-0">Delete Customer</h3>
              </div>
              <button onClick={() => setIsDeleteModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6">
              <p className="text-[#64748b] text-[15px] leading-relaxed m-0 mb-4">
                This action is <strong className="font-semibold text-[#1e2a52]">permanent</strong> and cannot be undone.<br/>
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
            
            {/* Footer */}
            <div className="bg-[#f8fafc] p-4 sm:px-6 flex items-center justify-end gap-3 border-t border-[#eaedf3]">
              <button 
                onClick={() => setIsDeleteModalOpen(false)} 
                className="px-5 py-2.5 rounded-lg font-semibold text-[#64748b] bg-white border border-[#eaedf3] shadow-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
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
