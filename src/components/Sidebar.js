import React from 'react';
import { motion } from 'framer-motion';
import { Home, ShoppingCart, Users, Settings, Bell, Package, Store } from 'lucide-react'; // Importamos Store para el Market
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/admin/dashboard' },
    { name: 'Market', icon: Store, path: '/admin/market' }, // Nueva sección de Market
    { name: 'Pedidos', icon: Package, path: '/admin/orders' },
    { name: 'Usuarios', icon: Users, path: '/admin/users' },
    { name: 'Configuración', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <motion.div
      className="w-64 bg-gray-900 text-white flex flex-col h-screen shadow-lg"
      initial={{ x: -200 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="p-6 border-b border-gray-700">
        <motion.h1
          className="text-3xl font-bold text-blue-400"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Multicompany
        </motion.h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item, index) => (
          <Link to={item.path} key={item.name}>
            <motion.div
              className={`flex items-center p-3 rounded-lg transition-colors duration-200 ${
                location.pathname === item.path
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index + 0.3 }}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.name}</span>
            </motion.div>
          </Link>
        ))}
      </nav>
      <div className="p-6 border-t border-gray-700 text-center text-gray-500 text-sm">
        © 2024 Multicompany. Todos los derechos reservados.
      </div>
    </motion.div>
  );
};

export default Sidebar;