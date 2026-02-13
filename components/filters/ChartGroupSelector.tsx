'use client'

import { Users } from 'lucide-react'

export function ChartGroupSelector() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
      <h3 className="text-xs font-semibold text-black mb-2">Chart View</h3>

      <div className="space-y-1">
        <button
          className="w-full text-left px-2 py-1.5 rounded transition-all duration-200
            flex items-center space-x-2
            bg-gradient-to-r from-[#52B69A] to-[#34A0A4] text-white shadow-sm"
        >
          <Users className="w-3 h-3 flex-shrink-0 text-white" />
          <span className="text-xs font-medium leading-tight">
            Customer Intelligence
          </span>
        </button>
      </div>

      <div className="mt-2 pt-2 border-t border-gray-100">
        <p className="text-[10px] text-black leading-tight">
          Customer database with proposition tables
        </p>
      </div>
    </div>
  )
}
