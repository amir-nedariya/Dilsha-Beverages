"use client";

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

export default function DashboardOverviewPage() {
  return (
    <>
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
              <tr style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                <th className="py-3 px-4 font-medium text-sm">Customer Name</th>
                <th className="py-3 px-4 font-medium text-sm">Contact Number</th>
                <th className="py-3 px-4 font-medium text-sm">Recent Order</th>
                <th className="py-3 px-4 font-medium text-sm">Status</th>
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
    </>
  );
}
