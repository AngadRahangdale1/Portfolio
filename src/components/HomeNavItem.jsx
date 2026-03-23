import React from 'react'
import { FiHome } from 'react-icons/fi'

const baseClasses =
  'inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[0.7rem] tracking-[0.18em] uppercase transition-colors'

function HomeNavItem({ active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${
        active ? 'text-sky-300' : 'text-white hover:text-sky-300'
      }`}
    >
      <span className="hidden sm:inline">Home</span>
      <FiHome className="text-sm" />
    </button>
  )
}

export default HomeNavItem
