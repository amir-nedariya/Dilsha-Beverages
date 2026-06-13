"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import CustomerManagement from './CustomerManagement';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from 'recharts';

const dailyData = [
  { name: 'Mon', sales: 120 }, { name: 'Tue', sales: 132 }, { name: 'Wed', sales: 101 },
  { name: 'Thu', sales: 134 }, { name: 'Fri', sales: 190 }, { name: 'Sat', sales: 230 }, { name: 'Sun', sales: 210 },
];

const monthlyData = [
  { name: 'Jan', sales: 4000 }, { name: 'Feb', sales: 3000 }, { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4780 }, { name: 'May', sales: 5890 }, { name: 'Jun', sales: 6390 },
];

const customerGrowthData = [
  { name: 'W1', customers: 120 }, { name: 'W2', customers: 150 },
  { name: 'W3', customers: 210 }, { name: 'W4', customers: 280 },
];

const revenueData = [
  { name: 'W1', revenue: 400 }, { name: 'W2', revenue: 300 },
  { name: 'W3', revenue: 550 }, { name: 'W4', revenue: 700 },
];

const recentCustomers = [
  { id: 1, name: 'Rahul Sharma', number: '+91 9876543210', order: '20 Bottles', status: 'Delivered' },
  { id: 2, name: 'Priya Patel', number: '+91 8765432109', order: '15 Bottles', status: 'Pending' },
  { id: 3, name: 'Amit Kumar', number: '+91 7654321098', order: '50 Liters', status: 'Delivered' },
  { id: 4, name: 'Neha Gupta', number: '+91 6543210987', order: '10 Bottles', status: 'Processing' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#f1f4f9]">
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`w-[260px] bg-white border-r border-[#eaedf3] flex flex-col p-6 px-4 shrink-0 fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between pb-8 px-2 text-[1.25rem] font-bold text-[#1e2a52]">
          <div className="flex items-center gap-3">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="bg-gradient-to-br from-[#a35cf4] to-[#6347f8] rounded-lg p-1">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Beverages App
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-[#828a9a] hover:text-[#1e2a52]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <ul className="flex flex-col gap-2 list-none p-0 m-0">
          <li>
            <button 
              onClick={() => { setActiveTab('overview'); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-none text-left ${activeTab === 'overview' ? 'text-[#2b3b8c] bg-[#f1f5ff]' : 'text-[#828a9a] hover:bg-[#f8fafc] hover:text-[#2b3b8c] bg-transparent'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              Dashboard
            </button>
          </li>
          <li>
            <button 
              onClick={() => { setActiveTab('customers'); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-none text-left ${activeTab === 'customers' ? 'text-[#2b3b8c] bg-[#f1f5ff]' : 'text-[#828a9a] hover:bg-[#f8fafc] hover:text-[#2b3b8c] bg-transparent'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Customer Management
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">

        {/* Header */}
        <div className="h-[70px] min-h-[70px] bg-white border-b border-[#eaedf3] flex items-center justify-between px-4 md:px-8 font-semibold text-[#1e2a52] sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            <div>{activeTab === 'overview' ? 'Overview' : 'Customer Management'}</div>
          </div>
          <button
            onClick={handleLogout}
            className="bg-[#fef2f2] text-red-500 border-none px-4 py-2 rounded-lg cursor-pointer font-medium flex items-center gap-2 transition-colors hover:bg-red-100"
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
        {activeTab === 'overview' ? (
        <div className="p-8">

          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            <div className="bg-white p-5 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#828a9a] text-sm font-medium m-0 mb-1">Total Customers</h3>
              <div className="text-2xl font-bold text-[#1e2a52]">1,244</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#828a9a] text-sm font-medium m-0 mb-1">Total Bottles Sold</h3>
              <div className="text-2xl font-bold text-[#1e2a52]">45,200</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#828a9a] text-sm font-medium m-0 mb-1">Total Liters Sold</h3>
              <div className="text-2xl font-bold text-[#1e2a52]">8,500 L</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#828a9a] text-sm font-medium m-0 mb-1">Monthly Revenue</h3>
              <div className="text-2xl font-bold text-[#1e2a52]">₹1,25,000</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#828a9a] text-sm font-medium m-0 mb-1">Pending Payments</h3>
              <div className="text-2xl font-bold text-red-500">₹12,400</div>
            </div>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Daily Sales Chart */}
            <div className="bg-white p-6 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#1e2a52] font-semibold text-lg m-0 mb-6">Daily Sales</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaedf3" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dx={-10} />
                    <Tooltip cursor={{fill: '#f1f5ff'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                    <Bar dataKey="sales" fill="#6347f8" radius={[4, 4, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Monthly Sales Chart */}
            <div className="bg-white p-6 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#1e2a52] font-semibold text-lg m-0 mb-6">Monthly Sales</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaedf3" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dx={-10} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="sales" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Customer Growth Chart */}
            <div className="bg-white p-6 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#1e2a52] font-semibold text-lg m-0 mb-6">Customer Growth</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={customerGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaedf3" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dx={-10} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                    <Line type="monotone" dataKey="customers" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Revenue Graph */}
            <div className="bg-white p-6 rounded-xl border border-[#eaedf3] shadow-sm">
              <h3 className="text-[#1e2a52] font-semibold text-lg m-0 mb-6">Revenue Graph</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaedf3" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#828a9a'}} dx={-10} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Customers Table */}
          <div className="bg-white p-6 rounded-xl border border-[#eaedf3] shadow-sm mb-8">
            <h3 className="text-[#1e2a52] font-semibold text-lg m-0 mb-6">Recent Customers</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#eaedf3]">
                    <th className="py-3 px-4 text-[#828a9a] font-medium text-sm">Customer Name</th>
                    <th className="py-3 px-4 text-[#828a9a] font-medium text-sm">Contact Number</th>
                    <th className="py-3 px-4 text-[#828a9a] font-medium text-sm">Recent Order</th>
                    <th className="py-3 px-4 text-[#828a9a] font-medium text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCustomers.map((customer) => (
                    <tr key={customer.id} className="border-b border-[#eaedf3] hover:bg-[#f8fafc] transition-colors">
                      <td className="py-4 px-4 font-medium text-[#1e2a52]">{customer.name}</td>
                      <td className="py-4 px-4 text-[#64748b]">{customer.number}</td>
                      <td className="py-4 px-4 text-[#64748b]">{customer.order}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${customer.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          customer.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                          {customer.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
        ) : (
          <div className="p-4 md:p-8">
            <CustomerManagement />
          </div>
        )}
      </div>
    </div>
  );
}
