"use client";

import { createContext, useContext, useState } from 'react';

const initialCustomers = [
  { 
    id: 1, name: 'Rahul Sharma', mobile: '+91 9876543210', email: 'rahul@example.com', address: '123 Main St, Mumbai', bottleType: '20L Jar', rate: 40, 
    records: [
      { id: 101, date: '2026-06-01', bottleType: '20L Jar', rate: 40, delivered: 2, emptyReturned: 2, payment: 0 },
      { id: 102, date: '2026-06-05', bottleType: '20L Jar', rate: 40, delivered: 3, emptyReturned: 2, payment: 0 },
      { id: 103, date: '2026-06-10', bottleType: '20L Jar', rate: 40, delivered: 0, emptyReturned: 0, payment: 200 }
    ] 
  },
  { id: 2, name: 'Priya Patel', mobile: '+91 8765432109', email: 'priya@example.com', address: '456 Park Ave, Delhi', bottleType: '1L Water Bottle', rate: 15, records: [] },
  { id: 3, name: 'Amit Kumar', mobile: '+91 7654321098', email: 'amit@example.com', address: '789 Link Rd, Bangalore', bottleType: '20L Jar', rate: 35, records: [] },
];

export const CustomerContext = createContext();

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [globalBottleTypeFilter, setGlobalBottleTypeFilter] = useState('All Customers');

  const addCustomer = (customer) => {
    setCustomers(prev => [...prev, { ...customer, id: Date.now(), records: [] }]);
  };

  const updateCustomer = (id, updatedCustomer) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...updatedCustomer } : c));
  };

  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  const addRecord = (customerId, record) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        return { ...c, records: [...(c.records || []), { ...record, id: Date.now() }] };
      }
      return c;
    }));
  };

  const updateRecord = (customerId, recordId, updatedRecord) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        return { ...c, records: c.records.map(r => r.id === recordId ? { ...r, ...updatedRecord } : r) };
      }
      return c;
    }));
  };

  const deleteRecord = (customerId, recordId) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        return { ...c, records: c.records.filter(r => r.id !== recordId) };
      }
      return c;
    }));
  };

  const bulkAddRecords = (bulkData) => {
    setCustomers(prev => {
      const recordsByCustomer = {};
      bulkData.forEach(({ customerId, record }) => {
        if (!recordsByCustomer[customerId]) recordsByCustomer[customerId] = [];
        recordsByCustomer[customerId].push({ ...record, id: Date.now() + Math.random() });
      });

      return prev.map(c => {
        if (recordsByCustomer[c.id]) {
          return { ...c, records: [...(c.records || []), ...recordsByCustomer[c.id]] };
        }
        return c;
      });
    });
  };

  return (
    <CustomerContext.Provider value={{ customers, setCustomers, addCustomer, updateCustomer, deleteCustomer, addRecord, updateRecord, deleteRecord, bulkAddRecords, globalBottleTypeFilter, setGlobalBottleTypeFilter }}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomerContext() {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomerContext must be used within a CustomerProvider');
  }
  return context;
}
