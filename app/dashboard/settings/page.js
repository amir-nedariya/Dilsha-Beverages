"use client";

import { useState } from 'react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentBottle, setCurrentBottle] = useState(null);
  const [formData, setFormData] = useState({ type: '', rate: '' });
  const [deleteInput, setDeleteInput] = useState('');
  const [deleteCode, setDeleteCode] = useState('');

  // Dummy data for the table
  const [bottleTypes, setBottleTypes] = useState([
    { id: 1, type: '20L Jar', rate: '40', createdBy: 'Amir', updatedBy: '-' },
    { id: 2, type: '1L Water Bottle', rate: '15', createdBy: 'Rehan', updatedBy: '-' },
    { id: 3, type: '500ml Water Bottle', rate: '10', createdBy: 'Dilshan', updatedBy: '-' },
  ]);

  const getBottleColor = (type) => {
    if (!type) return 'bg-gray-50 text-gray-600';
    if (type.includes('20L')) return 'bg-purple-50 text-purple-600';
    if (type.includes('1L')) return 'bg-emerald-50 text-emerald-600';
    if (type.includes('500ml')) return 'bg-amber-50 text-amber-600';
    return 'bg-blue-50 text-blue-600'; // Default
  };

  const filteredBottleTypes = bottleTypes.filter(b =>
    b.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredBottleTypes.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredBottleTypes.slice(indexOfFirstItem, indexOfLastItem);

  const openAddModal = () => {
    setCurrentBottle(null);
    setFormData({ type: '', rate: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (bottle) => {
    setCurrentBottle(bottle);
    setFormData({ type: bottle.type, rate: bottle.rate });
    setIsModalOpen(true);
  };

  const openDeleteModal = (bottle) => {
    setCurrentBottle(bottle);
    setDeleteCode(Math.floor(1000 + Math.random() * 9000).toString());
    setDeleteInput('');
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteInput === deleteCode && currentBottle) {
      setBottleTypes(bottleTypes.filter(b => b.id !== currentBottle.id));
      toast.success('Bottle type deleted successfully');
      setIsDeleteModalOpen(false);
      setCurrentBottle(null);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentBottle) {
      setBottleTypes(bottleTypes.map(b => b.id === currentBottle.id ? { ...b, type: formData.type, rate: formData.rate, updatedBy: 'Admin' } : b));
      toast.success('Bottle type updated successfully');
    } else {
      setBottleTypes([...bottleTypes, { id: Date.now(), type: formData.type, rate: formData.rate, createdBy: 'Admin', updatedBy: '-' }]);
      toast.success('Bottle type added successfully');
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 relative">

      {/* Header, Search & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-[#1e2a52] m-0 whitespace-nowrap">Settings</h2>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Search */}
          <div className="bg-white px-4 py-2.5 rounded-lg border border-[#eaedf3] shadow-sm flex items-center gap-3 w-full sm:w-[300px]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#828a9a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search bottle types..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full bg-transparent border-none outline-none text-[#1e2a52] placeholder-[#828a9a] text-sm"
            />
          </div>

          {/* Add Button */}
          <button
            onClick={openAddModal}
            className="text-white px-5 py-2.5 rounded-lg font-medium shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            + Add Bottle Type
          </button>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-xl border border-[#eaedf3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse min-w-[800px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                <th className="py-4 px-6 font-bold text-sm text-left">Bottle Type</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Rate (₹)</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Created By</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Updated By</th>
                <th className="py-4 px-6 font-bold text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length > 0 ? currentItems.map((bottle) => (
                <tr key={bottle.id} className="border-b border-[#eaedf3] hover:bg-[#f8fafc] transition-colors">
                  <td className="py-4 px-6 text-left">
                    <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getBottleColor(bottle.type)}`}>{bottle.type}</span>
                  </td>
                  <td className="py-4 px-6 text-emerald-600 font-bold">
                    ₹{bottle.rate}
                  </td>
                  <td className="py-4 px-6 text-[#828a9a] text-sm text-center">
                    {bottle.createdBy}
                  </td>
                  <td className="py-4 px-6 text-[#828a9a] text-sm text-center">
                    {bottle.updatedBy}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => openEditModal(bottle)} className="p-1.5 rounded-lg transition-colors hover:opacity-80" style={{ color: 'var(--primary)', backgroundColor: 'var(--primary-bg)' }} title="Edit">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 9.5-9.5z"></path></svg>
                      </button>
                      <button onClick={() => openDeleteModal(bottle)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-[#828a9a]">No bottle types found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-[#eaedf3] flex flex-col sm:flex-row items-center justify-between sm:justify-end gap-4 text-sm text-[#828a9a] bg-white rounded-b-xl">
          <span>{filteredBottleTypes.length > 0 ? indexOfFirstItem + 1 : 0} to {Math.min(indexOfLastItem, filteredBottleTypes.length)} of {filteredBottleTypes.length}</span>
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

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-[#eaedf3] flex items-center justify-between shrink-0">
              <h3 className="text-xl font-bold text-[#1e2a52] m-0">{currentBottle ? 'Edit Bottle Type' : 'Add Bottle Type'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col overflow-hidden">
              <div className="p-6 overflow-y-auto theme-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Bottle Type Name <span className="text-red-500">*</span></label>
                  <input required type="text" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all" placeholder="e.g. 20L Jar" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1e2a52] mb-2">Rate (₹) <span className="text-red-500">*</span></label>
                  <input required type="text" inputMode="numeric" pattern="[0-9]*" value={formData.rate} onChange={(e) => setFormData({ ...formData, rate: e.target.value.replace(/[^0-9]/g, '') })} className="w-full border border-[#eaedf3] rounded-lg p-3 text-sm outline-none theme-input transition-all" placeholder="e.g. 40" />
                </div>
              </div>
              </div>

              <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-[#eaedf3] shrink-0">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-lg font-medium text-[#828a9a] hover:bg-gray-100 transition-colors">Cancel</button>
                <button
                  type="submit"
                  className="text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all hover:opacity-90 hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  {currentBottle ? 'Update Bottle' : 'Save Bottle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && currentBottle && (
        <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-[420px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-5 flex items-center justify-between border-b border-[#eaedf3]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </div>
                <h3 className="text-lg font-bold text-[#1e2a52] m-0">Delete Bottle Type</h3>
              </div>
              <button onClick={() => setIsDeleteModalOpen(false)} className="text-[#828a9a] hover:text-[#1e2a52] transition-colors p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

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
