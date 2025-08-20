import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Settings, LogOut, LifeBuoy, Search } from 'lucide-react';

const Navbar = () => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
    setIsNotificationsOpen(false); // Close notifications if profile menu opens
  };

  const toggleNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    setIsProfileMenuOpen(false); // Close profile menu if notifications open
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Buscando:', searchTerm);
    // Aquí iría la lógica de búsqueda real
  };

  const profileMenuItems = [
    { name: 'Configuración', icon: Settings, action: () => console.log('Ir a configuración') },
    { name: 'Soporte', icon: LifeBuoy, action: () => console.log('Ir a soporte') },
    { name: 'Cerrar Sesión', icon: LogOut, action: () => console.log('Cerrar sesión') },
  ];

  const notifications = [
    { id: 1, message: 'Nuevo pedido #1234 recibido.', time: 'Hace 5 min', type: 'new_order' },
    { id: 2, message: 'Producto "Laptop X" tiene bajo stock.', time: 'Hace 1 hora', type: 'stock_alert' },
    { id: 3, message: 'Actualización de sistema disponible.', time: 'Ayer', type: 'system_update' },
    { id: 4, message: 'Nuevo usuario registrado: John Doe.', time: 'Hace 2 días', type: 'new_user' },
  ];

  return (
    <motion.nav
      className="bg-white p-4 shadow-md flex justify-between items-center relative z-10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="relative flex items-center w-1/3 max-w-md">
        <Search className="absolute left-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar productos, pedidos, usuarios..."
          className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>

      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <div className="relative">
          <motion.button
            onClick={toggleNotifications}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Bell className="w-6 h-6 text-gray-600" />
            {notifications.length > 0 && (
              <span className="absolute top-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white bg-red-500"></span>
            )}
          </motion.button>
          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl py-2 ring-1 ring-black ring-opacity-5"
              >
                <div className="px-4 py-2 text-sm font-semibold text-gray-800 border-b border-gray-200">
                  Notificaciones ({notifications.length})
                </div>
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div key={notification.id} className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0">
                      <p className="text-sm text-gray-900">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-gray-500">No hay notificaciones nuevas.</div>
                )}
                <div className="px-4 py-2 text-center border-t border-gray-200">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Ver todas</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Picture and Dropdown */}
        <div className="relative">
          <motion.img
            src="https://api.dicebear.com/8.x/fun-emoji/svg?seed=admin" // Generative avatar
            alt="Perfil"
            className="w-10 h-10 rounded-full cursor-pointer border-2 border-transparent hover:border-blue-400 transition-all duration-200"
            onClick={toggleProfileMenu}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          />
          <AnimatePresence>
            {isProfileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 ring-1 ring-black ring-opacity-5"
              >
                {profileMenuItems.map((item) => (
                  <motion.button
                    key={item.name}
                    onClick={item.action}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    {item.name}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;