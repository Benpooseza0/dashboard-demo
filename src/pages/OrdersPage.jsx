import React from 'react'
import { motion } from 'framer-motion'
import Header from '../components/common/Header'
import StatCard from '../components/common/StatCard'
import DailyOrders from '../components/orders/DailyOrders'
import OrderDistribution from '../components/orders/OrderDistribution'

import { CheckCircle, Clock, DollarSign, ShoppingBag } from 'lucide-react'
import OrdersTable from '../components/orders/OrdersTable'

const orderStats = {
  totalOrder: "1,234",
  pendingOrders: "56",
  completedOrders: "1,178",
  totalRevenue: "$98,765",
}

const OrdersPage = () => {
  return (
    <div className="flex flex-col overflow-auto relative z-10 min-h-screen">
      <Header title="Orders" />
      <main className="flex-1 py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8 px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard name="Total Orders" icon={ShoppingBag} value={orderStats.totalOrder} color="#6366F1" />
          <StatCard name="Pending Orders" icon={Clock} value={orderStats.pendingOrders} color="#F59E0B" />
          <StatCard name="Completed Orders" icon={CheckCircle} value={orderStats.completedOrders} color="#10B981" />
          <StatCard name="Total Revenue" icon={DollarSign} value={orderStats.totalRevenue} color="#EF4444" />
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 px-6">
          <DailyOrders />
          <OrderDistribution />
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 px-6">
          <OrdersTable />
        </div>
      </main>
    </div>
  )
}

export default OrdersPage
