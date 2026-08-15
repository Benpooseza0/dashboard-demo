import React, { useState } from 'react'
import SettingSection from './SettingSection'
import { HelpCircle, Plus } from 'lucide-react'

// import รูปจาก assets
import Google from '../../assets/google.png'
import X from '../../assets/X.png'
import Facebook from '../../assets/Facebook.png'

const ConnectedAccounts = () => {
  const [connectedAccounts, setConnectedAccounts] = useState([
    {
      id: 1,
      name: "Google",
      connected: true,
      icon: Google
    },
    {
      id: 2,
      name: "X",
      connected: false,
      icon: X
    },
    {
      id: 3,
      name: "Facebook",
      connected: true,
      icon: Facebook
    }
  ])

  return (
    <SettingSection icon={HelpCircle} title={"Connected Accounts"}>
      {connectedAccounts.map((account) => (
        <div key={account.id} className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <img
              src={account.icon}
              alt={`${account.name} icon`}
              className="w-6 h-6 object-cover rounded-full"
            />
            <span className="text-gray-300">{account.name}</span>
          </div>

          <button
            onClick={() =>
              setConnectedAccounts(
                connectedAccounts.map(acc =>
                  acc.id === account.id
                    ? { ...acc, connected: !acc.connected }
                    : acc
                )
              )
            }
            className={`px-3 py-1 rounded text-sm font-medium transition ${account.connected
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-green-600 hover:bg-green-700 text-white"
              }`}
          >
            {account.connected ? "Disconnect" : "Connect"}
          </button>
        </div>
      ))}

      {/* ปุ่มเพิ่มบัญชีใหม่ */}
      <button className="mt-4 flex items-center text-indigo-400 hover:text-indigo-300 transition duration-200">
        <Plus size={18} className="mr-2" />
        <span>Add Account</span>
      </button>
    </SettingSection>
  )
}

export default ConnectedAccounts
