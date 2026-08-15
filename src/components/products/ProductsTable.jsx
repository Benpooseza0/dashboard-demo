import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Edit, Search, Trash2 } from 'lucide-react'

const PRODUCT_DATA = [
  { id: 1, name: "Wireless Earbuds", category: "Electronics", price: 59.99, stock: 143, sales: 1200 },
  { id: 2, name: "Leather Wallet", category: "Accessories", price: 39.99, stock: 89, sales: 800 },
  { id: 3, name: "Smart Watch", category: "Electronics", price: 199.99, stock: 56, sales: 650 },
  { id: 4, name: "Yoga Mat", category: "Fitness", price: 29.99, stock: 210, sales: 950 },
  { id: 5, name: "Coffee Maker", category: "Home", price: 79.99, stock: 78, sales: 720 },
]

const ProductTable = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredProducts, setFilteredProducts] = useState(PRODUCT_DATA)

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase()
    setSearchTerm(term)
    const filtered = PRODUCT_DATA.filter(
      product =>
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
    )
    setFilteredProducts(filtered)
  }

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-100">Product List</h2>
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search Products..."
            className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search
            className="absolute left-3 top-2.5 text-gray-400"
            size={18}
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Stock</th> {/* ✅ */}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Sales</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody
            as={motion.tbody}
            className="divide-y divide-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filteredProducts.map(product => (
              <tr key={product.id}>
                <td className="px-6 py-4 flex gap-2 items-center text-gray-200">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0"
                    alt="Product-img"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  {product.name}
                </td>
                <td className="px-6 py-4 text-gray-200">{product.category}</td>
                <td className="px-6 py-4 text-gray-200">${product.price}</td>
                <td className="px-6 py-4 text-gray-200">{product.stock}</td>
                <td className="px-6 py-4 text-gray-200">{product.sales}</td>
                <td className="px-6 py-4 text-gray-200 flex gap-2">
                  <Edit className="text-blue-400 cursor-pointer" size={18} />
                  <Trash2 className="text-red-400 cursor-pointer" size={18} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </motion.div>
  )
}

export default ProductTable
