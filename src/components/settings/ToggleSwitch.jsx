import React from 'react'

const ToggleSwitch = ({ label, isOn, onToggle }) => {
    return (
        <div className="flex items-center justify-between">
            <span className="text-gray-300 select-none">{label}</span>
            <button
                type="button"
                onClick={onToggle}
                aria-pressed={isOn}
                className={`relative inline-flex items-center h-6 w-11 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isOn ? 'bg-indigo-600' : 'bg-gray-600'}`}
            >
                <span
                    className={`inline-block size-4 transform transition-transform bg-white rounded-full ${isOn ? 'translate-x-5' : 'translate-x-1'}`}
                />
            </button>
        </div>
    )
}

export default ToggleSwitch
