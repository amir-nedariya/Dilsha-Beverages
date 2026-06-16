"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCustomerContext } from '../context/CustomerContext';
import toast from 'react-hot-toast';

const getBottleColor = (type) => {
  if (!type) return 'bg-gray-50 text-gray-600';
  if (type.includes('20L')) return 'bg-purple-50 text-purple-600';
  if (type.includes('1L')) return 'bg-emerald-50 text-emerald-600';
  if (type.includes('500ml')) return 'bg-amber-50 text-amber-600';
  return 'bg-blue-50 text-blue-600'; // Default
};

// Simulating data fetched from the Settings page backend
const availableBottleTypes = [
  { type: '20L Jar', rate: '40' },
  { type: '1L Water Bottle', rate: '15' },
  { type: '500ml Water Bottle', rate: '10' }
];

export default function CustomerManagement() {
  const router = useRouter();
  const { customers, addCustomer, updateCustomer, deleteCustomer, globalBottleTypeFilter, setGlobalBottleTypeFilter } = useCustomerContext();
  const [searchQuery, setSearchQuery] = useState('');

  const uniqueBottleTypes = ['All Customers', ...new Set(customers.map(c => c.bottleType).filter(Boolean))];

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [deleteInput, setDeleteInput] = useState('');
  const [deleteCode, setDeleteCode] = useState('');
  const [currentCustomer, setCurrentCustomer] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', address: '', bottleType: availableBottleTypes[0].type, rate: availableBottleTypes[0].rate
  });

  const [currentPage, setCurrentPage] = useState(1);

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.mobile.includes(searchQuery);
    const matchesBottle = globalBottleTypeFilter === 'All Customers' || c.bottleType === globalBottleTypeFilter;
    return matchesSearch && matchesBottle;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem);

  const openAddModal = () => {
    setCurrentCustomer(null);
    setFormData({ name: '', mobile: '', email: '', address: '', bottleType: availableBottleTypes[0].type, rate: availableBottleTypes[0].rate });
    setIsModalOpen(true);
  };

  const openEditModal = (customer) => {
    setCurrentCustomer(customer);
    setFormData(customer);
    setIsModalOpen(true);
  };

  const openLedgerModal = (customer) => {
    router.push('/dashboard/customers/' + customer.id);
  };

  const openDeleteModal = (customer) => {
    setCustomerToDelete(customer);
    setDeleteCode(Math.floor(1000 + Math.random() * 9000).toString());
    setDeleteInput('');
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteInput === deleteCode && customerToDelete) {
      deleteCustomer(customerToDelete.id);
      toast.success('Customer deleted successfully');
      setIsDeleteModalOpen(false);
      setCustomerToDelete(null);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentCustomer) {
      updateCustomer(currentCustomer.id, formData);
      toast.success('Customer updated successfully');
    } else {
      addCustomer(formData);
      toast.success('Customer added successfully');
    }
    setIsModalOpen(false);
  };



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
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full bg-transparent border-none outline-none text-[#1e2a52] placeholder-[#828a9a] text-sm"
            />
          </div>

          {/* Bottle Type Filter */}
          <select 
            value={globalBottleTypeFilter}
            onChange={(e) => { setGlobalBottleTypeFilter(e.target.value); setCurrentPage(1); }}
            className="bg-white border border-[#eaedf3] text-[#1e2a52] font-semibold rounded-lg px-4 py-2.5 text-sm outline-none shadow-sm cursor-pointer transition-all appearance-none pr-10 w-full sm:w-auto shrink-0"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23828a9a' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1rem' }}
          >
            {uniqueBottleTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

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
          <table className="w-full text-center border-collapse min-w-[800px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                <th className="py-4 px-6 font-bold text-sm text-left">Customer Info</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Contact</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Bottle Type</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Rate (₹)</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length > 0 ? currentItems.map(customer => (
                <tr
                  key={customer.id}
                  onClick={() => openLedgerModal(customer)}
                  className="border-b border-[#eaedf3] hover:bg-[#f8fafc] transition-colors cursor-pointer"
                >
                  <td className="py-4 px-6 text-left">
                    <div className="font-semibold text-[#1e2a52]">{customer.name}</div>
                    <div className="text-xs text-[#828a9a] mt-1 line-clamp-1">{customer.address}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-[#1e2a52] text-sm">{customer.mobile}</div>
                    <div className="text-xs text-[#828a9a] mt-1">{customer.email}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getBottleColor(customer.bottleType)}`}>{customer.bottleType}</span>
                  </td>
                  <td className="py-4 px-6 text-[#1e2a52] font-medium text-center">
                    ₹{customer.rate}/L
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={(e) => { e.stopPropagation(); openLedgerModal(customer); }} className="px-3 py-1.5 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1 hover:opacity-80" style={{ backgroundColor: 'var(--primary-bg)', color: 'var(--primary)' }} title="Monthly Record">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        Ledger
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); openEditModal(customer); }} className="p-1.5 rounded-lg transition-colors hover:opacity-80" style={{ color: 'var(--primary)', backgroundColor: 'var(--primary-bg)' }} title="Edit">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 9.5-9.5z"></path></svg>
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); openDeleteModal(customer); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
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

        {/* Pagination */}
        <div className="p-4 border-t border-[#eaedf3] flex flex-col sm:flex-row items-center justify-between sm:justify-end gap-4 text-sm text-[#828a9a] bg-white rounded-b-xl">
          <span>{filteredCustomers.length > 0 ? indexOfFirstItem + 1 : 0} to {Math.min(indexOfLastItem, filteredCustomers.length)} of {filteredCustomers.length}</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-[#eaedf3] hover:bg-gray-50 text-[#1e2a52] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <span className="font-semibold text-[#1e2a52]">Page {currentPage} of {Math.max(1, totalPages)}</span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-1.5 rounded-lg border border-[#eaedf3] hover:bg-gray-50 text-[#1e2a52] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Customer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-[#eaedf3] flex items-center justify-between shrink-0">
              <h3 className="text-xl font-bold text-[#1e2a52] m-0">{currentCustomer ? 'Edit Customer' : 'Add New Customer'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col overflow-hidden">
              <div className="p-6 overflow-y-auto theme-scrollbar">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Full Name <span className="text-red-500">*</span></label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all" placeholder="Ente Customer name" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Mobile Number <span className="text-red-500">*</span></label>
                    <input required type="text" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all" placeholder="+91 1234567890" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Email Address</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all" placeholder="Customer@gmail.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Full Address <span className="text-red-500">*</span></label>
                    <textarea required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all resize-none h-24 theme-scrollbar" placeholder="Enter full delivery address"></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Bottle Type <span className="text-red-500">*</span></label>
                    <select
                      value={formData.bottleType}
                      onChange={(e) => {
                        const selectedType = e.target.value;
                        const selectedBottle = availableBottleTypes.find(b => b.type === selectedType);
                        setFormData({ ...formData, bottleType: selectedType, rate: selectedBottle ? selectedBottle.rate : formData.rate });
                      }}
                      className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all bg-white"
                    >
                      {availableBottleTypes.map(bottle => (
                        <option key={bottle.type} value={bottle.type}>{bottle.type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Rate (₹) / Liter</label>
                    <input readOnly type="number" value={formData.rate} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm bg-gray-50 text-[#828a9a] cursor-not-allowed outline-none transition-all" placeholder="Auto-filled rate" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-[#eaedf3] shrink-0">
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



      {/* Add Daily Record Modal */}
      {isRecordModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-[#eaedf3] flex items-center justify-between shrink-0">
              <h3 className="text-xl font-bold text-[#1e2a52] m-0">Add Daily Record</h3>
              <button onClick={() => setIsRecordModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <form onSubmit={handleAddRecord} className="flex flex-col overflow-hidden">
              <div className="p-6 space-y-5 overflow-y-auto theme-scrollbar">
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Date <span className="text-red-500">*</span></label>
                  <input required type="date" value={ledgerForm.date} onChange={(e) => setLedgerForm({ ...ledgerForm, date: e.target.value })} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all" />
                </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Delivered (Qty)</label>
                  <input type="text" inputMode="numeric" pattern="[0-9]*" value={ledgerForm.delivered} onChange={(e) => setLedgerForm({ ...ledgerForm, delivered: e.target.value.replace(/[^0-9]/g, '') })} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all bg-blue-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Empty Received</label>
                  <input type="text" inputMode="numeric" pattern="[0-9]*" value={ledgerForm.emptyReturned} onChange={(e) => setLedgerForm({ ...ledgerForm, emptyReturned: e.target.value.replace(/[^0-9]/g, '') })} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all bg-gray-50/50" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1e2a52] mb-1.5">Payment Received (₹)</label>
                <input type="text" inputMode="numeric" pattern="[0-9]*" value={ledgerForm.payment} onChange={(e) => setLedgerForm({ ...ledgerForm, payment: e.target.value.replace(/[^0-9]/g, '') })} className="w-full border border-[#eaedf3] rounded-xl p-3 text-sm outline-none theme-input transition-all bg-green-50/50" />
              </div>
              </div>

              <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-[#eaedf3] shrink-0">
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
                This action is <strong className="font-semibold text-[#1e2a52]">permanent</strong> and cannot be undone.<br />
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
