import React from 'react'
import { motion } from 'framer-motion'
import Header from '../components/common/Header'
import Profile from '../components/settings/Profile'
import Notifications from '../components/settings/Notifications'
import Security from '../components/settings/Security'
import ConnectedAccounts from '../components/settings/ConnectedAccounts'
import DangerZone from '../components/settings/DangerZone'

const SettingsPage = () => {
    return (
        <div className="flex flex-col overflow-auto relative z-10 min-h-screen">
            <Header title="Settings" />
            <motion.main
                className="flex-1 py-6 px-4 lg:px-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <Profile />
                <Notifications />
                <Security />
                <ConnectedAccounts />
                <DangerZone />
        
            </motion.main>
        </div>
    )
}

export default SettingsPage