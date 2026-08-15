import React from 'react'
import { motion } from 'framer-motion'
import StatCard from '../components/common/StatCard'
import Header from '../components/common/Header'
import { Users, UserCheck, UserX, Shield } from 'lucide-react'
import UsersTable from '../components/users/UsersTable'
import UserGrowthChart from '../components/users/UserGrowthChart'
import UserActivityHeatmap from '../components/users/UserActivityHeatmap'
import UserDemographicsChart from '../components/users/UserDemographicsChart'

const UsersPage = () => {
  return (
    <div className="flex flex-col overflow-auto relative z-10 min-h-screen">
      <Header title="Users" />
      <main className="flex-1 py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8 px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard name="Total Users" icon={Users} value={1234} color="#6366F1" />
          <StatCard name="Active Users" icon={UserCheck} value={980} color="#10B981" />
          <StatCard name="Inactive Users" icon={UserX} value={254} color="#F59E0B" />
          <StatCard name="Admins" icon={Shield} value={12} color="#EF4444" />
        </motion.div>

        {/* List */}
        <div className="mb-8 px-6">
          <UsersTable />
        </div>

        {/* USER CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8 mb-8 px-6">
          <UserGrowthChart />
          <UserActivityHeatmap />
        </div>

        {/* CHART */}
        <div className="mb-8 px-6">
          <UserDemographicsChart />
        </div>
      </main>
    </div>
  )
}

export default UsersPage
