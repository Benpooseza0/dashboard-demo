import React from 'react'
import { motion } from 'framer-motion'
import Header from '../components/common/Header'
import OverviewCards from '../components/analytics/OverviewCards'
import RevenueChart from '../components/analytics/RevenueChart'
import ChannelPerformance from '../components/analytics/ChannelPerformance'
import ProductPerformance from '../components/analytics/ProductPerformance'
import UserRetention from '../components/analytics/UserRetention'
import CustomerSegmentation from '../components/analytics/CustomerSegmentation'
import AIPoweredInsights from '../components/analytics/AIPoweredInsights'

const AnalyticsPage = () => {
    return (
        <div className="flex flex-col overflow-auto relative z-10 min-h-screen">
            <Header title="Analytics Dashboard" />
            <motion.main
                className="flex-1 py-6 px-4 lg:px-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                {/* Top Section */}
                <div className="mb-8 px-6">
                    <OverviewCards />
                </div>

                {/* Charts Section */}
                <div className="mb-8 px-6">
                    <RevenueChart />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 px-6">
                    <ChannelPerformance />
                    <ProductPerformance />
                    <UserRetention />
                    <CustomerSegmentation />
                </div>

                <div className="mb-8 px-6">
                    <AIPoweredInsights />
                </div>
            </motion.main>
        </div>
    )
}

export default AnalyticsPage
