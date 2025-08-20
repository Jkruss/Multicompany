import React from 'react';
import { motion } from 'framer-motion';
import { Settings, User, CreditCard, Bell, Globe } from 'lucide-react';

const SettingsPage = () => {
  return (
    <motion.div
      className="p-8 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
        Configuración del Sistema
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Settings */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex items-center mb-6">
            <Settings className="w-8 h-8 text-blue-600 mr-4" />
            <h3 className="text-2xl font-bold text-gray-800">General</h3>
          </div>
          <div className="space-y-6">
            <div>
              <label htmlFor="siteName" className="block text-sm font-medium text-gray-700 mb-1">Nombre del Sitio</label>
              <input
                type="text"
                id="siteName"
                defaultValue="Multicompany E-commerce"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">Moneda Predeterminada</label>
              <select
                id="currency"
                defaultValue="USD"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              >
                <option value="USD">Dólar Estadounidense (USD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="GBP">Libra Esterlina (GBP)</option>
              </select>
            </div>
            <motion.button
              className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Guardar Cambios
            </motion.button>
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="flex items-center mb-6">
            <Bell className="w-8 h-8 text-purple-600 mr-4" />
            <h3 className="text-2xl font-bold text-gray-800">Notificaciones</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="newOrderNotif" className="text-gray-700">Notificaciones de Nuevos Pedidos</label>
              <input type="checkbox" id="newOrderNotif" defaultChecked className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
            </div>
            <div className="flex items-center justify-between">
              <label htmlFor="stockAlerts" className="text-gray-700">Alertas de Bajo Stock</label>
              <input type="checkbox" id="stockAlerts" defaultChecked className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
            </div>
            <div className="flex items-center justify-between">
              <label htmlFor="userRegistrations" className="text-gray-700">Nuevos Registros de Usuario</label>
              <input type="checkbox" id="userRegistrations" className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500" />
            </div>
            <motion.button
              className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Actualizar Preferencias
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SettingsPage;