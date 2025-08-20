import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, Edit, Trash2, X, Search, Filter, ChevronDown, XCircle, TrendingDown } from 'lucide-react';

const initialProducts = [
  { id: 1, name: 'Laptop Ultrabook X1', category: 'Electrónica', price: 1200, stock: 50, image: 'https://via.placeholder.com/150/FF5733/FFFFFF?text=Laptop', offer: true, discount: 15 },
  { id: 2, name: 'Smartphone Galaxy Z', category: 'Electrónica', price: 800, stock: 120, image: 'https://via.placeholder.com/150/33FF57/FFFFFF?text=Smartphone', offer: false },
  { id: 3, name: 'Auriculares Inalámbricos Pro', category: 'Accesorios', price: 150, stock: 200, image: 'https://via.placeholder.com/150/3357FF/FFFFFF?text=Auriculares', offer: true, discount: 25 },
  { id: 4, name: 'Monitor Curvo 27"', category: 'Electrónica', price: 300, stock: 75, image: 'https://via.placeholder.com/150/F0FF33/FFFFFF?text=Monitor', offer: true, discount: 10 },
  { id: 5, name: 'Teclado Mecánico RGB', category: 'Accesorios', price: 90, stock: 150, image: 'https://via.placeholder.com/150/FF33F0/FFFFFF?text=Teclado', offer: false },
  { id: 6, name: 'Mouse Gaming Ergonómico', category: 'Accesorios', price: 60, stock: 100, image: 'https://via.placeholder.com/150/33F0FF/FFFFFF?text=Mouse', offer: true, discount: 20 },
  { id: 7, name: 'Cámara Web Full HD', category: 'Electrónica', price: 70, stock: 80, image: 'https://via.placeholder.com/150/FF8C33/FFFFFF?text=Webcam', offer: false },
  { id: 8, name: 'Impresora Multifunción', category: 'Oficina', price: 250, stock: 30, image: 'https://via.placeholder.com/150/8C33FF/FFFFFF?text=Impresora', offer: true, discount: 30 },
];

const Market = () => {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', stock: '', image: '', offer: false, discount: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showOffers, setShowOffers] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(initialProducts.map(p => p.category))];
    return ['Todas', ...uniqueCategories];
  }, []);

  const filteredProducts = useMemo(() => {
    let tempProducts = [...products];

    // Apply search filter
    if (searchTerm) {
      tempProducts = tempProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory !== 'Todas') {
      tempProducts = tempProducts.filter(product => product.category === selectedCategory);
    }

    // Apply price range filter
    if (minPrice !== '') {
      tempProducts = tempProducts.filter(product => product.price >= parseFloat(minPrice));
    }
    if (maxPrice !== '') {
      tempProducts = tempProducts.filter(product => product.price <= parseFloat(maxPrice));
    }

    // Apply offers filter
    if (showOffers) {
      tempProducts = tempProducts.filter(product => product.offer === true);
    }

    // Apply sorting
    tempProducts.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'category':
          aValue = a.category.toLowerCase();
          bValue = b.category.toLowerCase();
          break;
        default:
          return 0;
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return tempProducts;
  }, [products, searchTerm, selectedCategory, minPrice, maxPrice, showOffers, sortBy, sortOrder]);

  const handleAddProductClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setNewProduct({ name: '', category: '', price: '', stock: '', image: '', offer: false, discount: 0 });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setNewProduct({ ...newProduct, [name]: checked });
    } else {
      setNewProduct({ ...newProduct, [name]: value });
    }
  };

  const handleSubmitNewProduct = (e) => {
    e.preventDefault();
    const id = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const productToAdd = {
      ...newProduct,
      id,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      discount: parseInt(newProduct.discount) || 0
    };
    setProducts([...products, productToAdd]);
    handleCloseModal();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Todas');
    setMinPrice('');
    setMaxPrice('');
    setShowOffers(false);
    setSortBy('name');
    setSortOrder('asc');
  };

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  // Calculate statistics
  const productStats = useMemo(() => {
    return {
      totalProducts: products.length,
      totalInStock: products.reduce((sum, product) => sum + product.stock, 0),
      offerProducts: products.filter(product => product.offer).length,
      averagePrice: products.reduce((sum, product) => sum + product.price, 0) / products.length
    };
  }, [products]);

  return (
    <motion.div
      className="p-8 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-extrabold text-gray-900">
          Marketplace de Productos
        </h2>
        <motion.button
          className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddProductClick}
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Añadir Nuevo Producto
        </motion.button>
      </div>

      {/* Product Statistics */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Productos</h3>
          <p className="text-3xl font-bold text-blue-600">{productStats.totalProducts}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">En Stock</h3>
          <p className="text-3xl font-bold text-green-600">{productStats.totalInStock}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">En Oferta</h3>
          <p className="text-3xl font-bold text-orange-600">{productStats.offerProducts}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Precio Promedio</h3>
          <p className="text-3xl font-bold text-purple-600">${productStats.averagePrice.toFixed(2)}</p>
        </div>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar productos..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex space-x-4 w-full md:w-auto">
            <div className="relative w-full md:w-auto">
              <select
                className="w-full pl-4 pr-10 py-2 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800 appearance-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Ordenar por Nombre</option>
                <option value="price">Ordenar por Precio</option>
                <option value="category">Ordenar por Categoría</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            
            <div className="relative w-full md:w-auto">
              <select
                className="w-full pl-4 pr-10 py-2 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800 appearance-none"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="asc">Ascendente</option>
                <option value="desc">Descendente</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            
            <motion.button
              className="flex items-center bg-gray-100 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleFilters}
            >
              <Filter className="w-5 h-5 mr-1" />
              Filtros
            </motion.button>
          </div>
        </div>

        {/* Advanced Filters */}
        <AnimatePresence>
          {isFiltersOpen && (
            <motion.div
              className="mt-6 pt-6 border-t border-gray-200"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                  <select
                    className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio Mínimo</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio Máximo</label>
                  <input
                    type="number"
                    placeholder="10000"
                    className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 text-gray-800"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
                
                <div className="flex items-end">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={showOffers}
                        onChange={(e) => setShowOffers(e.target.checked)}
                      />
                      <div className={`block w-14 h-8 rounded-full ${showOffers ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${showOffers ? 'transform translate-x-6' : ''}`}></div>
                    </div>
                    <span className="text-gray-700 font-medium">Mostrar solo ofertas</span>
                  </label>
                </div>
              </div>
              
              <div className="mt-4 flex justify-end">
                <motion.button
                  className="flex items-center text-red-600 hover:text-red-800 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={clearFilters}
                >
                  <XCircle className="w-5 h-5 mr-1" />
                  Limpiar filtros
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Product Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden flex flex-col relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
            >
              {product.offer && (
                <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 flex items-center">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  {product.discount}% OFF
                </div>
              )}
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                  <div className="flex flex-col">
                    {product.offer ? (
                      <>
                        <span className="text-lg font-bold text-gray-900 line-through">${product.price.toFixed(2)}</span>
                        <span className="text-2xl font-extrabold text-blue-600">
                          ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                        </span>
                      </>
                    ) : (
                      <span className="text-2xl font-extrabold text-blue-600">${product.price.toFixed(2)}</span>
                    )}
                  </div>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${product.stock > 20 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    Stock: {product.stock}
                  </span>
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <motion.button
                    className="p-2 rounded-full bg-gray-100 text-blue-600 hover:bg-gray-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => console.log('Editar', product.id)}
                  >
                    <Edit className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    className="p-2 rounded-full bg-gray-100 text-red-600 hover:bg-gray-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => console.log('Eliminar', product.id)}
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.div
            className="col-span-full text-center py-10 text-gray-600 text-xl font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No se encontraron productos que coincidan con tu búsqueda o filtro.
          </motion.div>
        )}
      </motion.div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md relative"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Añadir Nuevo Producto</h3>
              <form onSubmit={handleSubmitNewProduct} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nombre del Producto</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={newProduct.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                  <input
                    type="text"
                    id="category"
                    name="category"
                    value={newProduct.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={newProduct.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    step="0.01"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    value={newProduct.stock}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">URL de Imagen</label>
                  <input
                    type="url"
                    id="image"
                    name="image"
                    value={newProduct.image}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Ej: https://via.placeholder.com/150"
                    required
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="offer"
                    name="offer"
                    checked={newProduct.offer}
                    onChange={handleInputChange}
                    className="mr-2"
                  />
                  <label htmlFor="offer" className="block text-sm font-medium text-gray-700">Producto en oferta</label>
                </div>
                {newProduct.offer && (
                  <div>
                    <label htmlFor="discount" className="block text-sm font-medium text-gray-700 mb-1">Porcentaje de descuento (%)</label>
                    <input
                      type="number"
                      id="discount"
                      name="discount"
                      value={newProduct.discount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      min="0"
                      max="100"
                    />
                  </div>
                )}
                <motion.button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors duration-300 mt-6"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Guardar Producto
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Market;