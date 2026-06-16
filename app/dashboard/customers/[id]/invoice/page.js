"use client";

import { useCustomerContext } from '../../../../context/CustomerContext';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function InvoicePage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { customers } = useCustomerContext();
  
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('');
  
  useEffect(() => {
    const customerId = params?.id;
    const monthQuery = searchParams.get('month');
    
    if (customerId && customers) {
      const customer = customers.find(c => c.id.toString() === customerId);
      setTimeout(() => setCurrentCustomer(customer), 0);
    }
    
    if (monthQuery) {
      setTimeout(() => setSelectedMonth(monthQuery), 0);
    } else {
      const d = new Date().toISOString();
      setTimeout(() => setSelectedMonth(d.slice(0, 7)), 0);
    }
  }, [params, searchParams, customers]);

  if (!currentCustomer) return <div className="p-8 text-center text-gray-500 font-semibold">Loading Invoice...</div>;

  const filteredRecords = currentCustomer.records?.filter(r => r.date.startsWith(selectedMonth)) || [];
  
  // Sort records by date ascending
  const sortedRecords = [...filteredRecords].sort((a, b) => new Date(a.date) - new Date(b.date));

  const totalDelivered = filteredRecords.reduce((sum, r) => sum + (Number(r.delivered) || 0), 0);
  const totalEmpty = filteredRecords.reduce((sum, r) => sum + (Number(r.emptyReturned) || 0), 0);
  const totalBilled = filteredRecords.reduce((sum, r) => {
    const recordRate = r.rate !== undefined ? Number(r.rate) : Number(currentCustomer.rate);
    return sum + ((Number(r.delivered) || 0) * recordRate);
  }, 0);
  const totalPaid = filteredRecords.reduce((sum, r) => sum + (Number(r.payment) || 0), 0);
  const balance = totalBilled - totalPaid;

  const handlePrint = () => {
    window.print();
  };

  const monthName = new Date(selectedMonth + '-01').toLocaleString('default', { month: 'long', year: 'numeric' });
  const invoiceNumber = `INV-${currentCustomer.id}-${selectedMonth.replace('-', '')}`;
  const currentDate = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  
  const startDateStr = new Date(selectedMonth + '-01').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const currentMonthStr = new Date().toISOString().slice(0, 7);
  let endDateStr = currentDate;
  if (selectedMonth !== currentMonthStr) {
    const [year, month] = selectedMonth.split('-');
    const lastDay = new Date(year, month, 0);
    endDateStr = lastDay.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans print:p-0 print:bg-white text-gray-800">
      
      {/* Non-printable action bar */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <button 
          onClick={() => router.push(`/dashboard/customers/${currentCustomer.id}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 font-bold px-4 py-2 rounded-lg transition-colors hover:bg-indigo-50"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Ledger
        </button>
        <button 
          onClick={handlePrint}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm transition-colors flex items-center gap-2"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
          Print Invoice
        </button>
      </div>

      {/* Printable Invoice Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden print:shadow-none print:rounded-none border border-gray-200 print:border-none relative">
        
        {/* Accent Top Border */}
        <div className="h-3 bg-indigo-600 w-full"></div>
        
        {/* Invoice Header */}
        <div className="p-8 sm:p-12 pb-8 flex flex-col sm:flex-row justify-between items-start">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-indigo-600 p-2.5 rounded-lg text-white">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h1 className="text-3xl font-black tracking-tight text-gray-900">Dilsha Beverages</h1>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium Drinking Water Supplier<br/>
              123 Industrial Area, Mumbai, 400001<br/>
              +91 9876543210<br/>
              support@dilshabeverages.com
            </p>
          </div>
          <div className="text-left sm:text-right mt-8 sm:mt-0">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-200 uppercase tracking-widest mb-4">Invoice</h2>
            <div className="space-y-1.5 text-sm">
              <p className="flex justify-start sm:justify-end gap-3"><span className="font-semibold text-gray-500">Invoice No:</span> <span className="font-bold text-gray-900">{invoiceNumber}</span></p>
              <p className="flex justify-start sm:justify-end gap-3"><span className="font-semibold text-gray-500">Date Issued:</span> <span className="font-bold text-gray-900">{currentDate}</span></p>
              <p className="flex justify-start sm:justify-end gap-3"><span className="font-semibold text-gray-500">Billing Period:</span> <span className="font-bold text-gray-900">{startDateStr} - {endDateStr}</span></p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-8 sm:mx-12 border-b-2 border-gray-100"></div>

        {/* Customer Details & Summary Info */}
        <div className="p-8 sm:p-12 flex flex-col sm:flex-row justify-between gap-8">
          <div className="w-full sm:w-1/2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Billed To</h3>
            <h2 className="text-xl font-extrabold text-gray-900 mb-2">{currentCustomer.name}</h2>
            <div className="text-gray-600 text-sm space-y-1">
              <p>{currentCustomer.mobile}</p>
              {currentCustomer.email && <p>{currentCustomer.email}</p>}
              {currentCustomer.address && <p className="max-w-xs pt-1">{currentCustomer.address}</p>}
            </div>
          </div>
          
          <div className="w-full sm:w-1/2 flex flex-col sm:items-start md:items-end">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 min-w-[200px]">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Amount Due</p>
              <p className={`text-3xl font-black ${balance > 0 ? 'text-indigo-600' : 'text-emerald-600'}`}>
                ₹{balance > 0 ? balance : 0}
              </p>
              {balance <= 0 && <p className="text-xs font-bold text-emerald-500 uppercase mt-1">Fully Paid</p>}
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="px-8 sm:px-12">
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200 text-gray-600 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold">Description</th>
                  <th className="py-3 px-4 font-bold text-center">Delivered</th>
                  <th className="py-3 px-4 font-bold text-center">Returned</th>
                  <th className="py-3 px-4 font-bold text-right">Payment</th>
                  <th className="py-3 px-4 font-bold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {sortedRecords.length > 0 ? (
                  sortedRecords.map((r, i) => {
                    const deliveredCount = Number(r.delivered) || 0;
                    const rRate = r.rate !== undefined ? Number(r.rate) : Number(currentCustomer.rate);
                    const amount = deliveredCount * rRate;
                    
                    return (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-gray-800">
                          Daily Supply - {new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="py-3 px-4 text-center font-medium text-gray-700">
                          {deliveredCount > 0 ? `${deliveredCount} × ₹${rRate}` : '-'}
                        </td>
                        <td className="py-3 px-4 text-center font-medium text-gray-500">
                          {Number(r.emptyReturned) > 0 ? r.emptyReturned : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-medium text-emerald-600">
                          {Number(r.payment) > 0 ? `₹${r.payment}` : '-'}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-gray-900">
                          {amount > 0 ? `₹${amount}` : '-'}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-gray-400 font-medium">No records found for this billing period.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals Section */}
        <div className="p-8 sm:p-12 flex flex-col sm:flex-row justify-between items-start gap-8">
          <div className="w-full sm:w-1/2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Payment Info</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Bank Name: HDFC Bank</p>
              <p>Account Name: Dilsha Beverages</p>
              <p>Account No: 12345678901234</p>
              <p>IFSC: HDFC0001234</p>
              <p className="mt-2 font-medium">UPI: dilshabeverages@okhdfc</p>
            </div>
            
            {/* Stamp Effect */}
            {balance <= 0 && (
              <div className="mt-6 inline-block border-4 border-emerald-500/30 rounded-lg px-6 py-2 rotate-[-5deg]">
                <p className="text-2xl font-black text-emerald-500/50 tracking-widest uppercase">Paid in Full</p>
              </div>
            )}
            {balance > 0 && (
              <div className="mt-6 inline-block border-4 border-red-500/30 rounded-lg px-6 py-2 rotate-[-5deg]">
                <p className="text-2xl font-black text-red-500/50 tracking-widest uppercase">Balance Due</p>
              </div>
            )}
          </div>
          
          <div className="w-full sm:w-1/3 space-y-3 text-sm">
            <div className="flex justify-between items-center text-gray-600 border-b border-gray-100 pb-2">
              <span>Total Bottles Delivered:</span>
              <span className="font-bold text-gray-900">{totalDelivered}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600 border-b border-gray-100 pb-2">
              <span>Total Empties Returned:</span>
              <span className="font-bold text-gray-900">{totalEmpty}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600 pt-2">
              <span>Subtotal:</span>
              <span className="font-bold text-gray-900">₹{totalBilled}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600 pb-2 border-b border-gray-200">
              <span>Payments Received:</span>
              <span className="font-bold text-emerald-600">- ₹{totalPaid}</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-lg font-bold text-gray-900">Balance Due:</span>
              <span className={`text-xl font-black ${balance > 0 ? 'text-indigo-600' : 'text-gray-900'}`}>
                ₹{balance > 0 ? balance : 0}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 text-center border-t border-gray-200 mt-4">
          <p className="text-gray-500 font-medium text-sm">Thank you for your business!</p>
          <p className="text-gray-400 text-xs mt-1">This is a computer generated invoice and does not require a signature.</p>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            zoom: 0.85; /* Scale down to ensure it fits on 1 page */
          }
          body * {
            visibility: hidden;
          }
          #root, #__next {
            visibility: visible;
          }
          .min-h-screen {
            min-height: auto;
          }
          .max-w-4xl {
            max-w: 100%;
          }
          /* Make the printable container visible and remove its scroll/height limits if any */
          .print\\:hidden {
            display: none !important;
          }
          /* Print exact colors */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:rounded-none {
            border-radius: 0 !important;
          }
          /* Position the invoice at the very top */
          .bg-gray-100.font-sans {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            visibility: visible;
          }
          .bg-gray-100.font-sans * {
            visibility: visible;
          }
        }
      `}</style>
    </div>
  );
}
