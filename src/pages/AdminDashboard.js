import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, TrendingUp, Package, Users, DollarSign, ShoppingBag } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const salesData = [
  { name: 'Ene', ventas: 4000, pedidos: 2400 },
  { name: 'Feb', ventas: 3000, pedidos: 1398 },
  { name: 'Mar', ventas: 2000, pedidos: 9800 },
  { name: 'Abr', ventas: 2780, pedidos: 3908 },
  { name: 'May', ventas: 1890, pedidos: 4800 },
  { name: 'Jun', ventas: 2390, pedidos: 3800 },
  { name: 'Jul', ventas: 3490, pedidos: 4300 },
];

const AdminDashboard = () => {
  const stats = [
    { name: 'Ventas Totales', value: '$12,345', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Pedidos Completados', value: '150', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Nuevos Usuarios', value: '25', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Productos en Stock', value: '567', icon: ShoppingBag, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  ];

  return (
    <motion.div
      className="p-8 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
        Dashboard de Administración
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-200 flex items-center space-x-4 ${stat.bg}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
          >
            <div className={`p-3 rounded-full ${stat.bg}`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sales Chart */}
      <motion.div
        className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 mb-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Ventas y Pedidos Mensuales</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={salesData}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} className="text-sm text-gray-600" />
            <YAxis axisLine={false} tickLine={false} className="text-sm text-gray-600" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0px 0px 10px rgba(0,0,0,0.1)' }} />
            <Area type="monotone" dataKey="ventas" stroke="#8884d8" fillOpacity={1} fill="url(#colorVentas)" />
            <Area type="monotone" dataKey="pedidos" stroke="#82ca9d" fillOpacity={1} fill="url(#colorPedidos)" />
            <defs>
              <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPedidos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Actividad Reciente</h3>
        <ul className="space-y-4">
          <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-gray-700 font-medium">Pedido #1235 - Nuevo cliente</span>
            <span className="text-gray-500 text-sm">Hace 10 minutos</span>
          </li>
          <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-gray-700 font-medium">Producto "Smartwatch Pro" actualizado</span>
            <span className="text-gray-500 text-sm">Hace 30 minutos</span>
          </li>
          <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-gray-700 font-medium">Nuevo usuario registrado: Jane Doe</span>
            <span className="text-gray-500 text-sm">Hace 1 hora</span>
          </li>
          <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-gray-700 font-medium">Stock bajo para "Auriculares Bluetooth"</span>
            <span className="text-gray-500 text-sm">Hace 2 horas</span>
          </li>
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default AdminDashboard;