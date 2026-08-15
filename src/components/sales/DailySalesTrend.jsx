import React from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, Legend, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const dailySalesData = [
  { name: "Mon", sales: 900 },
  { name: "Tue", sales: 800 },
  { name: "Wed", sales: 400 },
  { name: "Thu", sales: 1000 },
  { name: "Fri", sales: 1300 },
  { name: "Sat", sales: 1600 },
  { name: "Sun", sales: 1400 },
]

const DailySalesTrend = () => {
  return (
    <motion.div
      className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h2 className="text-xl font-semibold text-gray-100 mb-4">Daily Sales Trend</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={dailySalesData}>
          <CartesianGrid strokeDasharray='3 3' stroke='#374151' />
          <XAxis dataKey='name' stroke='#9CA3AF' />
          <YAxis stroke='#9CA3AF' />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(31, 41, 55, 0.8)",
              borderColor: "#4B5563",
            }}
            itemStyle={{ color: "#E5E7EB" }}
          />
          <Legend />
          <Bar dataKey='sales' fill='#6366F1' />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

export default DailySalesTrend
