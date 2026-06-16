"use client";

import { useState, useEffect } from 'react';
import { useCustomerContext } from '../../context/CustomerContext';
import toast from 'react-hot-toast';

export default function DailyEntryPage() {
  const { customers, bulkAddRecords, globalBottleTypeFilter, setGlobalBottleTypeFilter } = useCustomerContext();
  const [selectedDate, setSelectedDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [entries, setEntries] = useState({});
  const [selectedCustomers, setSelectedCustomers] = useState(new Set());
  const [isSaving, setIsSaving] = useState(false);
  
  // Bulk update modal state
  const [bulkUpdateModal, setBulkUpdateModal] = useState({ isOpen: false, field: null, title: '' });
  const [bulkUpdateValue, setBulkUpdateValue] = useState('');

  // Initialize selected date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setTimeout(() => setSelectedDate(today), 0);
  }, []);

  const handleEntryChange = (customerId, field, value) => {
    setEntries(prev => ({
      ...prev,
      [customerId]: {
        ...prev[customerId],
        [field]: value
      }
    }));
    // Auto-select the customer when they type something
    if (!selectedCustomers.has(customerId) && value) {
      setSelectedCustomers(prev => new Set(prev).add(customerId));
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = new Set(filteredCustomers.map(c => c.id));
      setSelectedCustomers(allIds);
    } else {
      setSelectedCustomers(new Set());
    }
  };

  const handleSelectCustomer = (customerId) => {
    const newSelected = new Set(selectedCustomers);
    if (newSelected.has(customerId)) {
      newSelected.delete(customerId);
    } else {
      newSelected.add(customerId);
    }
    setSelectedCustomers(newSelected);
  };

  const handleApplyBulkUpdate = (e) => {
    e.preventDefault();
    if (!bulkUpdateValue) return;
    
    if (selectedCustomers.size === 0) {
      toast.error('Please select at least one customer using checkboxes first.');
      setBulkUpdateModal({ isOpen: false, field: null, title: '' });
      return;
    }
    
    setEntries(prev => {
      const newEntries = { ...prev };
      selectedCustomers.forEach(customerId => {
        newEntries[customerId] = {
          ...newEntries[customerId],
          [bulkUpdateModal.field]: bulkUpdateValue
        };
      });
      return newEntries;
    });
    
    setBulkUpdateModal({ isOpen: false, field: null, title: '' });
    setBulkUpdateValue('');
    toast.success(`Successfully applied to ${selectedCustomers.size} customers.`);
  };

  const handleSaveAll = () => {
    if (!selectedDate) {
      toast.error('Please select a date first.');
      return;
    }

    setIsSaving(true);

    const recordsToAdd = [];
    Object.keys(entries).forEach(customerIdStr => {
      const customerId = parseInt(customerIdStr);
      const entry = entries[customerId];
      
      // Only process if at least one field has a value AND the customer is selected
      if (entry && (entry.delivered || entry.emptyReturned || entry.payment) && selectedCustomers.has(customerId)) {
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
          recordsToAdd.push({
            customerId: customerId,
            record: {
              date: selectedDate,
              bottleType: customer.bottleType,
              rate: customer.rate,
              delivered: entry.delivered ? parseInt(entry.delivered) : 0,
              emptyReturned: entry.emptyReturned ? parseInt(entry.emptyReturned) : 0,
              payment: entry.payment ? parseFloat(entry.payment) : 0
            }
          });
        }
      }
    });

    if (recordsToAdd.length > 0) {
      bulkAddRecords(recordsToAdd);
      
      // Clear entries after successful save
      setEntries({});
      
      toast.success(`Successfully saved ${recordsToAdd.length} entries!`);
    } else {
      toast.error('No data entered to save.');
    }

    setIsSaving(false);
  };

  const getBottleTypeColor = (type) => {
    if (!type) return 'bg-gray-50 text-gray-600 border-gray-200';
    if (type.includes('20L')) return 'bg-purple-50 text-purple-600 border-purple-200';
    if (type.includes('10L')) return 'bg-pink-50 text-pink-600 border-pink-200';
    if (type.includes('1L')) return 'bg-emerald-50 text-emerald-600 border-emerald-200';
    if (type.includes('500ml')) return 'bg-amber-50 text-amber-600 border-amber-200';
    return 'bg-blue-50 text-blue-600 border-blue-200';
  };

  const uniqueBottleTypes = ['All Customers', ...new Set(customers.map(c => c.bottleType).filter(Boolean))];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) || customer.mobile.includes(searchQuery);
    const matchesBottle = globalBottleTypeFilter === 'All Customers' || customer.bottleType === globalBottleTypeFilter;
    return matchesSearch && matchesBottle;
  });

  return (
    <div className="flex flex-col gap-6 relative">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
        {/* Left Side: Search */}
        <div className="w-full sm:w-[300px]">
          <div className="bg-white px-4 py-2.5 rounded-lg border border-[#eaedf3] shadow-sm flex items-center gap-3">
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
        </div>

        {/* Right Side: Filters & Actions */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3 w-full md:w-auto">

          <select 
            value={globalBottleTypeFilter}
            onChange={(e) => setGlobalBottleTypeFilter(e.target.value)}
            className="bg-white border border-[#eaedf3] text-[#1e2a52] font-semibold rounded-lg px-4 py-2.5 text-sm outline-none shadow-sm cursor-pointer transition-all appearance-none pr-10 w-full sm:w-auto shrink-0"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23828a9a' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1rem' }}
          >
            {uniqueBottleTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-white border border-[#eaedf3] text-[#1e2a52] font-semibold rounded-lg px-4 py-2.5 text-sm outline-none shadow-sm cursor-pointer transition-all w-full sm:w-auto shrink-0"
          />
          <button 
            onClick={handleSaveAll}
            disabled={isSaving}
            className="text-white px-5 py-2.5 rounded-lg font-medium shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="17 21 17 13 7 13 7 21"></polyline>
              <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
            {isSaving ? 'Saving...' : 'Save All Entries'}
          </button>
        </div>
      </div>

      {/* Spreadsheet Table */}
      <div className="bg-white rounded-xl border border-[#eaedf3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto theme-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                <th className="py-4 px-6 w-12 text-center">
                  <input 
                    type="checkbox" 
                    onChange={handleSelectAll}
                    checked={filteredCustomers.length > 0 && selectedCustomers.size === filteredCustomers.length}
                    className="w-4 h-4 rounded border-[#eaedf3] text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </th>
                <th className="py-4 px-6 font-bold text-sm whitespace-nowrap">Customer Info</th>
                <th className="py-4 px-6 font-bold text-sm whitespace-nowrap w-40">Bottle Type</th>
                <th className="py-4 px-6 font-bold text-sm whitespace-nowrap w-32">Rate (₹)</th>
                <th className="py-4 px-6 font-bold text-sm whitespace-nowrap w-36">
                  <div className="flex items-center gap-2">
                    Delivered
                    <button 
                      onClick={() => setBulkUpdateModal({ isOpen: true, field: 'delivered', title: 'Mark All Delivered' })}
                      className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors shrink-0"
                      title="Bulk update selected customers"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                    </button>
                  </div>
                </th>
                <th className="py-4 px-6 font-bold text-sm whitespace-nowrap w-36">
                  <div className="flex items-center gap-2">
                    Empty Returned
                    <button 
                      onClick={() => setBulkUpdateModal({ isOpen: true, field: 'emptyReturned', title: 'Mark All Empty Returned' })}
                      className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors shrink-0"
                      title="Bulk update selected customers"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                    </button>
                  </div>
                </th>
                <th className="py-4 px-6 font-bold text-sm whitespace-nowrap w-36">Payment (₹)</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer, index) => {
                  const entry = entries[customer.id] || {};
                  // Alternate row backgrounds slightly for spreadsheet feel
                  const isEven = index % 2 === 0;
                  const isSelected = selectedCustomers.has(customer.id);
                  
                  return (
                    <tr key={customer.id} className={`${isEven ? 'bg-white' : 'bg-[#f8fafc]'} ${isSelected ? 'bg-indigo-50/50' : ''} border-b border-[#eaedf3] hover:bg-indigo-50/80 transition-colors group`}>
                      <td className="py-4 px-6 text-center">
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={() => handleSelectCustomer(customer.id)}
                          className="w-4 h-4 rounded border-[#eaedf3] text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                        />
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-[#1e2a52] whitespace-nowrap">{customer.name}</div>
                        <div className="text-xs font-semibold text-[#828a9a] whitespace-nowrap">{customer.mobile}</div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${getBottleTypeColor(customer.bottleType)}`}>
                          {customer.bottleType}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-[#828a9a]">
                        ₹{customer.rate}
                      </td>
                      <td className="py-4 px-6">
                        <input 
                          type="text" 
                          inputMode="numeric" 
                          pattern="[0-9]*" 
                          placeholder="0"
                          value={entry.delivered || ''} 
                          onChange={(e) => handleEntryChange(customer.id, 'delivered', e.target.value.replace(/[^0-9]/g, ''))}
                          className="w-full h-10 border border-[#eaedf3] rounded-lg px-3 text-sm font-bold text-[#1e2a52] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-white shadow-sm"
                        />
                      </td>
                      <td className="py-4 px-6">
                        <input 
                          type="text" 
                          inputMode="numeric" 
                          pattern="[0-9]*" 
                          placeholder="0"
                          value={entry.emptyReturned || ''} 
                          onChange={(e) => handleEntryChange(customer.id, 'emptyReturned', e.target.value.replace(/[^0-9]/g, ''))}
                          className="w-full h-10 border border-[#eaedf3] rounded-lg px-3 text-sm font-bold text-[#1e2a52] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all bg-white shadow-sm"
                        />
                      </td>
                      <td className="py-4 px-6">
                        <input 
                          type="text" 
                          inputMode="numeric" 
                          pattern="[0-9]*" 
                          placeholder="0"
                          value={entry.payment || ''} 
                          onChange={(e) => handleEntryChange(customer.id, 'payment', e.target.value.replace(/[^0-9]/g, ''))}
                          className="w-full h-10 border border-[#eaedf3] rounded-lg px-3 text-sm font-bold text-green-600 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all bg-green-50/30 shadow-sm"
                        />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-[#828a9a] font-semibold">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Footer hint */}
      <div className="flex items-center gap-2 text-sm font-semibold text-[#828a9a] px-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        <span>Pro Tip: Use the &apos;Tab&apos; key on your keyboard to quickly jump to the next input box.</span>
      </div>

      {/* Bulk Update Modal */}
      {bulkUpdateModal.isOpen && (
        <div className="fixed inset-0 bg-black/40 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1e2a52] m-0">{bulkUpdateModal.title}</h3>
              <button onClick={() => setBulkUpdateModal({ isOpen: false, field: null, title: '' })} className="text-[#828a9a] hover:bg-gray-100 hover:text-[#1e2a52] p-1.5 rounded-lg transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            <form onSubmit={handleApplyBulkUpdate}>
              <div className="px-5 pb-5 space-y-4">
                <div>
                  <input 
                    type="text" 
                    inputMode="numeric" 
                    pattern="[0-9]*" 
                    autoFocus
                    required
                    value={bulkUpdateValue}
                    onChange={(e) => setBulkUpdateValue(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full border border-[#eaedf3] rounded-xl p-3 text-2xl font-bold text-[#1e2a52] outline-none theme-input focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-center" 
                    placeholder="0" 
                  />
                  <p className="text-center text-xs text-[#828a9a] mt-2 font-medium">Enter value for selected customers</p>
                </div>
                
                {selectedCustomers.size === 0 ? (
                  <div className="bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-lg text-center">
                    Please select at least 1 customer first.
                  </div>
                ) : (
                  <div className="bg-indigo-50 text-indigo-700 text-xs font-semibold p-3 rounded-lg text-center">
                    Updating {selectedCustomers.size} customer{selectedCustomers.size !== 1 ? 's' : ''}
                  </div>
                )}
              </div>
              
              <div className="p-4 bg-gray-50 flex gap-3 border-t border-[#eaedf3]">
                <button type="button" onClick={() => setBulkUpdateModal({ isOpen: false, field: null, title: '' })} className="flex-1 py-2.5 rounded-xl font-semibold text-[#828a9a] hover:bg-gray-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={selectedCustomers.size === 0} className="flex-1 py-2.5 rounded-xl font-bold text-white shadow-md hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0" style={{ backgroundColor: 'var(--primary)' }}>
                  Apply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
